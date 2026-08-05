import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding ChronoForm Database...');

  // Create default achievements
  const achievements = [
    { id: 'first_session', title: 'First Ignition', description: 'Completed your first focus session', iconName: 'Flame' },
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

  // Create demo user
  const user = await prisma.user.upsert({
    where: { email: 'architect@chronoform.io' },
    update: {},
    create: {
      email: 'architect@chronoform.io',
      name: 'Constructivist Architect',
      profile: {
        create: {
          bio: 'Building productivity machines inspired by Soviet Constructivism and 1970s graphics.',
          streakDays: 5,
        },
      },
      settings: {
        create: {
          theme: 'constructivism',
          alarmSound: 'bell',
        },
      },
      tasks: {
        create: [
          {
            title: 'Refactor Kinetic Typography Engine',
            priority: 'HIGH',
            tag: 'Design',
            estimatedCycles: 4,
            completedCycles: 2,
          },
          {
            title: 'Synthesize Web Audio Ambient Channels',
            priority: 'MEDIUM',
            tag: 'Audio',
            estimatedCycles: 2,
            completedCycles: 2,
            completed: true,
          },
        ],
      },
    },
  });

  console.log(`Database seeded successfully for user: ${user.email}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
