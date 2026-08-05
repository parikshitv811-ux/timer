import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function GET(
  req: NextRequest,
  { params }: { params: { roomId: string } }
) {
  try {
    const roomId = params.roomId;
    const messages = await prisma.message.findMany({
      where: { roomId },
      orderBy: { createdAt: 'asc' },
      take: 50,
      include: {
        sender: {
          select: {
            username: true,
            name: true,
          },
        },
      },
    });

    return NextResponse.json({ messages });
  } catch (error) {
    return NextResponse.json({ messages: [] });
  }
}

export async function POST(
  req: NextRequest,
  { params }: { params: { roomId: string } }
) {
  try {
    const roomId = params.roomId;
    const body = await req.json();
    const { senderUsername, content } = body;

    if (!senderUsername || !content) {
      return NextResponse.json({ error: 'Missing parameters' }, { status: 400 });
    }

    const sender = await prisma.user.findUnique({ where: { username: senderUsername } });
    if (!sender) {
      return NextResponse.json({ error: 'Sender not found' }, { status: 404 });
    }

    const message = await prisma.message.create({
      data: {
        roomId,
        senderId: sender.id,
        content,
      },
    });

    return NextResponse.json({ success: true, message });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to post room message' }, { status: 500 });
  }
}
