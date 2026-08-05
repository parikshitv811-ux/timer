import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    const tasks = await prisma.task.findMany({
      orderBy: { createdAt: 'desc' },
    });
    return NextResponse.json({ success: true, tasks });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to fetch tasks' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { userId, title, priority, tag, estimatedPomodoros, notes } = body;

    const task = await prisma.task.create({
      data: {
        userId: userId || 'demo-user-id',
        title,
        priority: priority || 'MEDIUM',
        tag: tag || 'General',
        estimatedPomodoros: estimatedPomodoros || 1,
        notes: notes || null,
      },
    });

    return NextResponse.json({ success: true, task });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to create task' }, { status: 500 });
  }
}
