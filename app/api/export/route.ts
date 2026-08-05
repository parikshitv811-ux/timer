import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const format = searchParams.get('format') || 'json';

  try {
    const sessions = await prisma.timerSession.findMany({
      orderBy: { createdAt: 'desc' },
    });
    const tasks = await prisma.task.findMany({
      orderBy: { createdAt: 'desc' },
    });

    if (format === 'csv') {
      const headers = ['SessionID', 'Timestamp', 'DurationMinutes', 'Mode', 'TaskTitle'];
      const rows = sessions.map((s) => [s.id, s.createdAt.toISOString(), s.durationMinutes, s.mode, `"${s.taskTitle || ''}"`]);
      const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');

      return new Response(csv, {
        headers: {
          'Content-Type': 'text/csv',
          'Content-Disposition': 'attachment; filename=chronoform_export.csv',
        },
      });
    }

    return NextResponse.json({
      exportedAt: new Date().toISOString(),
      sessions,
      tasks,
    });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Export failed' }, { status: 500 });
  }
}
