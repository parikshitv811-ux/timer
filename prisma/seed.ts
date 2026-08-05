import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding ChronoForm Real Social Ecosystem Database...');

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

  // 3. Seed Real User Profiles
  const rahulUser = await prisma.user.upsert({
    where: { username: 'codingrahul' },
    update: {},
    create: {
      email: 'rahul@chronoform.io',
      username: 'codingrahul',
      name: 'Rahul Sharma',
      country: 'India 🇮🇳',
      studyCategory: 'Engineering Student',
      currentGoal: 'Preparing for GATE Exam',
      profile: {
        create: {
          bio: 'CS Student specializing in system architecture & GATE prep.',
          streakDays: 14,
          pomodorosCount: 52,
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

  const alexUser = await prisma.user.upsert({
    where: { username: 'alexdesigner' },
    update: {},
    create: {
      email: 'alex@chronoform.io',
      username: 'alexdesigner',
      name: 'Alex Miller',
      country: 'United States 🇺🇸',
      studyCategory: 'UI/UX Designer',
      currentGoal: 'Designing Brutalist Interfaces',
      profile: {
        create: {
          bio: 'Typography enthusiast & product designer.',
          streakDays: 28,
          pomodorosCount: 94,
        },
      },
    },
  });

  console.log(`Real social database seeded successfully for @codingrahul and @alexdesigner!`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
