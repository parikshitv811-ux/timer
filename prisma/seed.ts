import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding ChronoForm Social Ecosystem Database...');

  // 1. Seed Achievements
  const achievements = [
    { id: 'first_session', title: 'First Ignition', description: 'Completed your first Pomodoro', iconName: 'Flame' },
    { id: 'sessions_10', title: 'Constructivist Cadence', description: 'Completed 10 focus sessions', iconName: 'Shield' },
    { id: 'sessions_100', title: 'Centurion of Focus', description: 'Completed 100 focus sessions', iconName: 'Award' },
    { id: 'hours_100', title: '100 Hour Vanguard', description: 'Accumulated 100 total hours of deep work', iconName: 'Clock' },
  ];

  for (const a of achievements) {
    await prisma.achievement.upsert({
      where: { id: a.id },
      update: a,
      create: a,
    });
  }

  // 2. Seed Public Focus Rooms
  const publicRooms = [
    { id: 'r-study', name: 'STUDY ROOM', category: 'STUDY', description: 'Quiet coworking space for students & exam prep' },
    { id: 'r-coding', name: 'CODING ROOM', category: 'CODING', description: 'Deep work library for developers & software engineers' },
    { id: 'r-exam', name: 'EXAM PREPARATION', category: 'EXAM', description: 'Intense retention space for competitive exams' },
    { id: 'r-creative', name: 'CREATIVE ROOM', category: 'CREATIVE', description: 'Visual design, art, and creative iteration space' },
    { id: 'r-writing', name: 'WRITING ROOM', category: 'WRITING', description: 'Distraction-free literature and writing lab' },
    { id: 'r-night', name: 'NIGHT FOCUS', category: 'NIGHT', description: 'Late-night owl concentration chamber' },
  ];

  for (const r of publicRooms) {
    await prisma.room.upsert({
      where: { id: r.id },
      update: r,
      create: r,
    });
  }

  // 3. Seed Demo Users & Profile
  const mainUser = await prisma.user.upsert({
    where: { email: 'architect@chronoform.io' },
    update: {},
    create: {
      email: 'architect@chronoform.io',
      username: 'ConstructivistArchitect',
      name: 'Constructivist Architect',
      profile: {
        create: {
          bio: 'Building virtual focus worlds inspired by Soviet Constructivism and 1970s graphics.',
          streakDays: 12,
          pomodorosCount: 42,
        },
      },
      settings: {
        create: {
          theme: 'constructivism',
          alarmSound: 'bell',
        },
      },
    },
  });

  console.log(`Database seeded successfully!`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
