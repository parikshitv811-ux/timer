import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const timeframe = searchParams.get('timeframe') || 'TODAY';

  const leaderboard = [
    { rank: 1, name: 'Alex M.', avatar: '👩‍🎨', hoursFocused: '8h 20m', pomodorosCount: 18, streak: 45, badge: '🥇 CHAMPION' },
    { rank: 2, name: 'Priya R.', avatar: '👩‍💻', hoursFocused: '6h 45m', pomodorosCount: 15, streak: 28, badge: '🥈 VANGUARD' },
    { rank: 3, name: 'John D.', avatar: '👨‍🎓', hoursFocused: '5h 30m', pomodorosCount: 12, streak: 19, badge: '🥉 DYNAMO' },
    { rank: 4, name: 'Constructivist Architect', avatar: '👤', hoursFocused: '4h 15m', pomodorosCount: 9, streak: 12, badge: 'TOP 5%' },
    { rank: 5, name: 'Sarah K.', avatar: '📚', hoursFocused: '3h 50m', pomodorosCount: 8, streak: 30, badge: 'SCHOLAR' },
  ];

  return NextResponse.json({ success: true, timeframe, leaderboard });
}
