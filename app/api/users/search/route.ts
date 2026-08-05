import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const query = searchParams.get('q') || '';

    if (!query.trim()) {
      const users = await prisma.user.findMany({
        take: 10,
        select: {
          id: true,
          username: true,
          name: true,
          avatarUrl: true,
          country: true,
          studyCategory: true,
          currentGoal: true,
        },
      });
      return NextResponse.json({ users });
    }

    const cleanQuery = query.replace(/^%40|^@/, '');

    const users = await prisma.user.findMany({
      where: {
        OR: [
          { username: { contains: cleanQuery } },
          { name: { contains: cleanQuery } },
          { studyCategory: { contains: cleanQuery } },
        ],
      },
      take: 20,
      select: {
        id: true,
        username: true,
        name: true,
        avatarUrl: true,
        country: true,
        studyCategory: true,
        currentGoal: true,
      },
    });

    return NextResponse.json({ users });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to search users' }, { status: 500 });
  }
}
