import { NextResponse } from 'next/server';

export async function GET() {
  const friends = [
    { id: 'f-1', name: 'Rahul S.', avatar: '👨‍💻', pomodorosToday: 6, isOnline: true },
    { id: 'f-2', name: 'Alex M.', avatar: '👩‍🎨', pomodorosToday: 4, isOnline: true },
    { id: 'f-3', name: 'Sarah K.', avatar: '📚', pomodorosToday: 8, isOnline: false },
  ];

  const activity = [
    { id: 'fa-1', friendName: 'Rahul S.', avatar: '👨‍💻', action: 'completed 🍅 6 Pomodoros in Coding Room', timestamp: '10m ago' },
    { id: 'fa-2', friendName: 'Alex M.', avatar: '👩‍🎨', action: 'joined Creative Room', timestamp: '25m ago' },
    { id: 'fa-3', friendName: 'Sarah K.', avatar: '📚', action: 'reached 30-Day Focus Streak', timestamp: '2h ago' },
  ];

  return NextResponse.json({ success: true, friends, activity });
}
