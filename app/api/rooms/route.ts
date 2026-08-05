import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    const rooms = await prisma.room.findMany({
      include: {
        members: true,
      },
    });
    return NextResponse.json({ success: true, rooms });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to fetch rooms' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, category, isPrivate } = body;

    const roomCode = isPrivate ? Math.random().toString(36).substring(2, 8).toUpperCase() : null;

    const room = await prisma.room.create({
      data: {
        name,
        category: category || 'STUDY',
        isPrivate: isPrivate || false,
        roomCode,
      },
    });

    return NextResponse.json({ success: true, room });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to create room' }, { status: 500 });
  }
}
