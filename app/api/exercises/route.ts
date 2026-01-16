import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { SkillType, LevelType, TaskType, ExerciseStatus } from '@prisma/client';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    
    const skill = searchParams.get('skill') as SkillType | null;
    const level = searchParams.get('level') as LevelType | null;
    const taskType = searchParams.get('taskType') as TaskType | null;
    const status = searchParams.get('status') || 'ALL';
    const page = parseInt(searchParams.get('page') || '1');
    const pageSize = parseInt(searchParams.get('pageSize') || '12');
    
    // Build where clause
    const where: any = {
      status: ExerciseStatus.PUBLISHED
    };
    
    if (skill) where.skill = skill;
    if (level) where.level = level;
    if (taskType) where.taskType = taskType;

    // Get total count
    const total = await prisma.exercise.count({ where });

    // Get exercises with pagination
    const exercises = await prisma.exercise.findMany({
      where,
      select: {
        id: true,
        title: true,
        skill: true,
        level: true,
        taskType: true,
        creditsCostPerSentence: true,
        basePointsPerSentence: true,
        questionEn: true,
        createdAt: true,
        _count: {
          select: {
            sentences: true,
            attempts: true
          }
        },
        sentences: {
          take: 1,
          orderBy: { order: 'asc' },
          select: {
            viText: true
          }
        }
      },
      orderBy: { createdAt: 'desc' },
      skip: (page - 1) * pageSize,
      take: pageSize
    });

    // Format response
    const items = exercises.map(ex => ({
      id: ex.id,
      title: ex.title,
      skill: ex.skill,
      level: ex.level,
      taskType: ex.taskType,
      creditsCostPerSentence: ex.creditsCostPerSentence,
      basePointsPerSentence: ex.basePointsPerSentence,
      sentencesTotal: ex._count.sentences,
      attemptCount: ex._count.attempts,
      status: 'NEW', // TODO: Calculate based on user attempts
      lastAttemptAt: null, // TODO: Get from user attempts
      previewVi: ex.sentences[0]?.viText?.substring(0, 150) + '...' || ''
    }));

    return NextResponse.json({
      items,
      page,
      pageSize,
      total,
      totalPages: Math.ceil(total / pageSize)
    });
  } catch (error) {
    console.error('Error fetching exercises:', error);
    return NextResponse.json(
      { error: 'Failed to fetch exercises' },
      { status: 500 }
    );
  }
}
