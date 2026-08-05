import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    const sessions = await prisma.timerSession.findMany({
      take: 50,
      orderBy: { createdAt: 'desc' },
    });
    return NextResponse.json({ success: true, sessions });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Database connection failed' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { userId, durationMinutes, mode, taskTitle } = body;

    // Create session record
    const session = await prisma.timerSession.create({
      data: {
        userId: userId || 'demo-user-id',
        durationMinutes: durationMinutes || 25,
        mode: mode || 'WORK',
        taskTitle: taskTitle || null,
      },
    });

    return NextResponse.json({ success: true, session });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to create timer session' }, { status: 500 });
  }
}
