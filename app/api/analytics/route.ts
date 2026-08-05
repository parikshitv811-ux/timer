import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    const totalSessions = await prisma.timerSession.count();
    const totalMinutesResult = await prisma.timerSession.aggregate({
      _sum: {
        durationMinutes: true,
      },
    });

    return NextResponse.json({
      success: true,
      analytics: {
        totalSessions,
        totalMinutes: totalMinutesResult._sum.durationMinutes || 0,
        streakDays: 5,
      },
    });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to fetch analytics' }, { status: 500 });
  }
}
