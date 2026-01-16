import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { evaluateTranslation } from '@/lib/ai/feedback';
import { AttemptSentenceStatus, PointsReason } from '@prisma/client';

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ attemptId: string; order: string }> }
) {
  try {
    const { attemptId, order } = await params;
    const { userAnswerEn } = await request.json();
    const sentenceOrder = parseInt(order);

    if (!userAnswerEn || userAnswerEn.trim().length === 0) {
      return NextResponse.json(
        { error: 'Translation cannot be empty' },
        { status: 400 }
      );
    }

    // Get attempt with exercise and sentences
    const attempt = await prisma.attempt.findUnique({
      where: { id: attemptId },
      include: {
        exercise: {
          include: {
            sentences: {
              where: { order: sentenceOrder }
            }
          }
        },
        user: {
          include: {
            profile: true,
            streak: true
          }
        }
      }
    });

    if (!attempt) {
      return NextResponse.json(
        { error: 'Attempt not found' },
        { status: 404 }
      );
    }

    const sentence = attempt.exercise.sentences[0];
    if (!sentence) {
      return NextResponse.json(
        { error: 'Sentence not found' },
        { status: 404 }
      );
    }

    // Check if already submitted
    const existingSubmission = await prisma.attemptSentence.findUnique({
      where: {
        attemptId_sentenceOrder: {
          attemptId,
          sentenceOrder
        }
      }
    });

    if (existingSubmission) {
      return NextResponse.json(
        { error: 'Sentence already submitted. Use update endpoint to revise.' },
        { status: 400 }
      );
    }

    // Evaluate translation using AI
    const feedback = await evaluateTranslation(
      sentence.viText,
      userAnswerEn,
      sentence.referenceEn || undefined,
      attempt.exercise.level,
      attempt.exercise.taskType
    );

    // Calculate points
    const basePoints = attempt.exercise.basePointsPerSentence;
    const accuracyBonus = Math.floor(feedback.accuracyPercent / 20); // 0-5 bonus
    const pointsEarned = basePoints + accuracyBonus;
    const creditsSpent = attempt.exercise.creditsCostPerSentence;

    // Create attempt sentence
    const attemptSentence = await prisma.attemptSentence.create({
      data: {
        attemptId,
        sentenceId: sentence.id,
        sentenceOrder,
        userAnswerEn,
        status: AttemptSentenceStatus.GRADED,
        score: feedback.overallScore,
        accuracyPercent: feedback.accuracyPercent,
        feedbackJson: feedback as any
      }
    });

    // Update attempt progress
    const newSentencesCompleted = attempt.sentencesCompleted + 1;
    const isCompleted = newSentencesCompleted >= attempt.sentencesTotal;

    await prisma.attempt.update({
      where: { id: attemptId },
      data: {
        sentencesCompleted: newSentencesCompleted,
        lastSentenceOrder: sentenceOrder,
        pointsEarned: attempt.pointsEarned + pointsEarned,
        creditsSpent: attempt.creditsSpent + creditsSpent,
        completedAt: isCompleted ? new Date() : null,
        totalScore: isCompleted ? await calculateTotalScore(attemptId) : null
      }
    });

    // Update user credits
    await prisma.user.update({
      where: { id: attempt.userId },
      data: {
        credits: { decrement: creditsSpent }
      }
    });

    // Update profile stats
    if (attempt.user.profile) {
      await prisma.profile.update({
        where: { userId: attempt.userId },
        data: {
          totalPoints: { increment: pointsEarned },
          totalSentences: { increment: 1 },
          // Update avg accuracy (rolling average)
          avgAccuracy: {
            set: calculateNewAvgAccuracy(
              attempt.user.profile.avgAccuracy,
              attempt.user.profile.totalSentences,
              feedback.accuracyPercent
            )
          }
        }
      });
    }

    // Add points to ledger
    await prisma.pointsLedger.create({
      data: {
        userId: attempt.userId,
        points: pointsEarned,
        reason: PointsReason.SENTENCE_COMPLETED,
        attemptId
      }
    });

    // Update streak
    await updateStreak(attempt.userId);

    return NextResponse.json({
      attempt: {
        attemptId,
        sentencesCompleted: newSentencesCompleted,
        sentencesTotal: attempt.sentencesTotal,
        currentOrder: isCompleted ? null : sentenceOrder + 1,
        pointsEarnedDelta: pointsEarned,
        creditsSpent,
        isCompleted
      },
      result: feedback
    });
  } catch (error) {
    console.error('Error submitting sentence:', error);
    return NextResponse.json(
      { error: 'Failed to submit sentence' },
      { status: 500 }
    );
  }
}

async function calculateTotalScore(attemptId: string): Promise<number> {
  const sentences = await prisma.attemptSentence.findMany({
    where: { attemptId },
    select: { score: true }
  });
  
  if (sentences.length === 0) return 0;
  
  const total = sentences.reduce((sum, s) => sum + (s.score || 0), 0);
  return total / sentences.length;
}

function calculateNewAvgAccuracy(
  currentAvg: number,
  totalSentences: number,
  newAccuracy: number
): number {
  if (totalSentences === 0) return newAccuracy;
  return ((currentAvg * totalSentences) + newAccuracy) / (totalSentences + 1);
}

async function updateStreak(userId: string): Promise<void> {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const streak = await prisma.streak.findUnique({
    where: { userId }
  });

  if (!streak) {
    await prisma.streak.create({
      data: {
        userId,
        currentStreak: 1,
        longestStreak: 1,
        lastActiveDate: today
      }
    });
    return;
  }

  const lastActive = streak.lastActiveDate;
  if (!lastActive) {
    await prisma.streak.update({
      where: { userId },
      data: {
        currentStreak: 1,
        longestStreak: Math.max(1, streak.longestStreak),
        lastActiveDate: today
      }
    });
    return;
  }

  const lastActiveDay = new Date(lastActive);
  lastActiveDay.setHours(0, 0, 0, 0);

  const diffDays = Math.floor((today.getTime() - lastActiveDay.getTime()) / (1000 * 60 * 60 * 24));

  if (diffDays === 0) {
    // Same day, no change
    return;
  } else if (diffDays === 1) {
    // Next day, increment streak
    const newStreak = streak.currentStreak + 1;
    await prisma.streak.update({
      where: { userId },
      data: {
        currentStreak: newStreak,
        longestStreak: Math.max(newStreak, streak.longestStreak),
        lastActiveDate: today
      }
    });
  } else {
    // Gap, reset streak
    await prisma.streak.update({
      where: { userId },
      data: {
        currentStreak: 1,
        lastActiveDate: today
      }
    });
  }
}
