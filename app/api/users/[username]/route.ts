import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function GET(
  req: NextRequest,
  { params }: { params: { username: string } }
) {
  try {
    const rawUsername = params.username || '';
    const username = rawUsername.replace(/^%40|^@/, '');

    const user = await prisma.user.findUnique({
      where: { username },
      include: {
        profile: true,
        sessions: {
          take: 10,
          orderBy: { createdAt: 'desc' },
        },
      },
    });

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    return NextResponse.json({
      id: user.id,
      username: user.username,
      name: user.name,
      avatarUrl: user.avatarUrl,
      country: user.country,
      languages: user.languages,
      studyCategory: user.studyCategory,
      currentGoal: user.currentGoal,
      profile: user.profile,
      sessionsCount: user.sessions.length,
    });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch user profile' }, { status: 500 });
  }
}
