import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const exercise = await prisma.exercise.findUnique({
      where: { id },
      include: {
        sentences: {
          orderBy: { order: 'asc' }
        },
        dictionaryEntries: {
          orderBy: { term: 'asc' }
        },
        _count: {
          select: { attempts: true }
        }
      }
    });

    if (!exercise) {
      return NextResponse.json(
        { error: 'Exercise not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      id: exercise.id,
      title: exercise.title,
      skill: exercise.skill,
      level: exercise.level,
      taskType: exercise.taskType,
      questionEn: exercise.questionEn,
      creditsCostPerSentence: exercise.creditsCostPerSentence,
      basePointsPerSentence: exercise.basePointsPerSentence,
      sentencesTotal: exercise.sentences.length,
      attemptCount: exercise._count.attempts,
      sentences: exercise.sentences.map(s => ({
        id: s.id,
        order: s.order,
        viText: s.viText,
        referenceEn: s.referenceEn
      })),
      dictionary: exercise.dictionaryEntries.map(d => ({
        id: d.id,
        term: d.term,
        pos: d.pos,
        meaningVi: d.meaningVi,
        exampleEn: d.exampleEn,
        ipa: d.ipa
      }))
    });
  } catch (error) {
    console.error('Error fetching exercise:', error);
    return NextResponse.json(
      { error: 'Failed to fetch exercise' },
      { status: 500 }
    );
  }
}
