import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function GET(req: NextRequest) {
  try {
    const sessions = await prisma.timerSession.findMany({
      take: 20,
      orderBy: { createdAt: 'desc' },
      include: {
        user: {
          select: {
            username: true,
            name: true,
            avatarUrl: true,
          },
        },
      },
    });

    const activities = sessions.map((s) => ({
      id: s.id,
      user: `@${s.user.username}`,
      userName: s.user.name || s.user.username,
      avatar: s.user.avatarUrl || '🎯',
      action: `completed 🍅 ${s.durationMinutes}m focus session`,
      timestamp: s.createdAt.toISOString(),
    }));

    return NextResponse.json({ activities });
  } catch (error) {
    return NextResponse.json({ activities: [] });
  }
}
