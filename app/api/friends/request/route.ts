import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { senderUsername, receiverUsername, action } = body;

    if (!senderUsername || !receiverUsername) {
      return NextResponse.json({ error: 'Missing parameters' }, { status: 400 });
    }

    const sender = await prisma.user.findUnique({ where: { username: senderUsername } });
    const receiver = await prisma.user.findUnique({ where: { username: receiverUsername } });

    if (!sender || !receiver) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    if (action === 'send') {
      const friendReq = await prisma.friendRequest.upsert({
        where: {
          senderId_receiverId: {
            senderId: sender.id,
            receiverId: receiver.id,
          },
        },
        update: { status: 'PENDING' },
        create: {
          senderId: sender.id,
          receiverId: receiver.id,
          status: 'PENDING',
        },
      });
      return NextResponse.json({ success: true, request: friendReq });
    } else if (action === 'accept') {
      await prisma.friendRequest.updateMany({
        where: {
          senderId: sender.id,
          receiverId: receiver.id,
        },
        data: { status: 'ACCEPTED' },
      });

      await prisma.friendship.upsert({
        where: {
          userId_friendId: {
            userId: sender.id,
            friendId: receiver.id,
          },
        },
        update: { status: 'ACCEPTED' },
        create: {
          userId: sender.id,
          friendId: receiver.id,
          status: 'ACCEPTED',
        },
      });

      return NextResponse.json({ success: true, status: 'ACCEPTED' });
    }

    return NextResponse.json({ error: 'Invalid action' }, { status: 400 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to process friend request' }, { status: 500 });
  }
}
