import { NextResponse } from 'next/server';
import { generateAIFocusInsight } from '@/lib/aiCoachEngine';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { historyCount = 5, completedPomodoros = 8 } = body;

    const insight = generateAIFocusInsight(historyCount, completedPomodoros);

    return NextResponse.json({
      success: true,
      insight,
    });
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Failed to generate AI insight' }, { status: 500 });
  }
}
