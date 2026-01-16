import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// Create new attempt
export async function POST(request: NextRequest) {
  try {
    const { exerciseId, userId } = await request.json();

    // For now, use demo user if no userId provided
    const user = userId || (await prisma.user.findFirst())?.id;
    
    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 401 }
      );
    }

    // Get exercise to know sentence count
    const exercise = await prisma.exercise.findUnique({
      where: { id: exerciseId },
      include: {
        _count: { select: { sentences: true } }
      }
    });

    if (!exercise) {
      return NextResponse.json(
        { error: 'Exercise not found' },
        { status: 404 }
      );
    }

    // Check if user has an incomplete attempt
    const existingAttempt = await prisma.attempt.findFirst({
      where: {
        userId: user,
        exerciseId,
        completedAt: null
      }
    });

    if (existingAttempt) {
      return NextResponse.json({
        attemptId: existingAttempt.id,
        exerciseId,
        sentencesTotal: existingAttempt.sentencesTotal,
        sentencesCompleted: existingAttempt.sentencesCompleted,
        currentOrder: existingAttempt.lastSentenceOrder + 1
      });
    }

    // Create new attempt
    const attempt = await prisma.attempt.create({
      data: {
        userId: user,
        exerciseId,
        sentencesTotal: exercise._count.sentences,
        sentencesCompleted: 0,
        lastSentenceOrder: 0
      }
    });

    return NextResponse.json({
      attemptId: attempt.id,
      exerciseId,
      sentencesTotal: attempt.sentencesTotal,
      sentencesCompleted: 0,
      currentOrder: 1
    });
  } catch (error) {
    console.error('Error creating attempt:', error);
    return NextResponse.json(
      { error: 'Failed to create attempt' },
      { status: 500 }
    );
  }
}

// Get user attempts
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const exerciseId = searchParams.get('exerciseId');

    // Get demo user for now
    const user = await prisma.user.findFirst();
    
    if (!user) {
      return NextResponse.json({ attempts: [] });
    }

    const where: any = { userId: user.id };
    if (exerciseId) where.exerciseId = exerciseId;

    const attempts = await prisma.attempt.findMany({
      where,
      include: {
        exercise: {
          select: {
            title: true,
            skill: true,
            level: true,
            taskType: true
          }
        },
        _count: {
          select: { sentences: true }
        }
      },
      orderBy: { startedAt: 'desc' }
    });

    return NextResponse.json({ attempts });
  } catch (error) {
    console.error('Error fetching attempts:', error);
    return NextResponse.json(
      { error: 'Failed to fetch attempts' },
      { status: 500 }
    );
  }
}
