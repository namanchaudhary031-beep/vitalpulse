const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcrypt');

const prisma = new PrismaClient();

const firstNames = ['Alex', 'Jordan', 'Taylor', 'Morgan', 'Casey', 'Riley', 'Avery', 'Quinn', 'Sage', 'Rowan', 'Dakota', 'Skylar', 'Phoenix', 'River', 'Kai', 'Reese', 'Blake', 'Cameron', 'Drew', 'Emerson', 'Finley', 'Harper', 'Hayden', 'Jamie', 'Jesse', 'Kendall', 'Logan', 'Marley', 'Parker', 'Peyton'];
const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson', 'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin', 'Lee', 'Walker', 'Hall', 'Allen', 'Young', 'King', 'Wright', 'Scott', 'Green', 'Baker'];

const activities = ['Running', 'Cycling', 'Swimming', 'Yoga', 'Weightlifting', 'Walking', 'Hiking', 'Dancing', 'Boxing', 'Pilates', 'Basketball', 'Tennis', 'Soccer', 'Volleyball', 'Rowing', 'Climbing', 'Stretching', 'HIIT', 'Zumba', 'Meditation'];

const goalTitles = {
  Fitness: ['Run 5K', 'Lose 10 lbs', 'Build Muscle', 'Complete Marathon', 'Daily Exercise', '100 Push-ups', 'Yoga Master', 'Flexibility Goal'],
  Nutrition: ['Drink 8 Glasses Water', 'Eat 5 Veggies Daily', 'Meal Prep Weekly', 'Cut Sugar', 'Protein Goal', 'Healthy Breakfast', 'No Fast Food'],
  Health: ['Sleep 8 Hours', 'Lower Blood Pressure', 'Reduce Stress', 'Regular Checkups', 'Take Vitamins', 'Improve Posture'],
  Mindfulness: ['Meditate Daily', 'Gratitude Journal', 'Digital Detox', 'Read 30 Min', 'Practice Breathing', 'Mindful Eating']
};

const achievements = [
  { name: 'First Step', description: 'Complete your first activity', icon: '🎯', criteria: JSON.stringify({ type: 'activity', count: 1 }) },
  { name: 'Week Warrior', description: 'Log activities for 7 consecutive days', icon: '🔥', criteria: JSON.stringify({ type: 'streak', days: 7 }) },
  { name: 'Century Club', description: 'Complete 100 activities', icon: '💯', criteria: JSON.stringify({ type: 'activity', count: 100 }) },
  { name: 'Goal Getter', description: 'Complete 10 goals', icon: '🏆', criteria: JSON.stringify({ type: 'goal', count: 10 }) },
  { name: 'Hydration Hero', description: 'Log water intake for 30 days', icon: '💧', criteria: JSON.stringify({ type: 'water', days: 30 }) },
  { name: 'Sleep Champion', description: 'Get 8+ hours sleep for 14 days', icon: '😴', criteria: JSON.stringify({ type: 'sleep', days: 14 }) },
  { name: 'Marathon Master', description: 'Run 100 total miles', icon: '🏃', criteria: JSON.stringify({ type: 'distance', miles: 100 }) },
  { name: 'Consistency King', description: '30-day streak', icon: '👑', criteria: JSON.stringify({ type: 'streak', days: 30 }) }
];

const moods = ['Excellent', 'Good', 'Fair', 'Poor'];
const statuses = ['Not Started', 'In Progress', 'Completed'];

function randomDate(start, end) {
  return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
}

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomElement(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

async function main() {
  console.log('🌱 Starting seed...');

  // Clear existing data
  await prisma.streak.deleteMany();
  await prisma.achievement.deleteMany();
  await prisma.goal.deleteMany();
  await prisma.healthMetric.deleteMany();
  await prisma.activity.deleteMany();
  await prisma.users.deleteMany();

  const hashedPassword = await bcrypt.hash('password123', 10);
  const users = [];

  // Create 50 users
  console.log('👥 Creating 50 users...');
  for (let i = 0; i < 50; i++) {
    const firstName = randomElement(firstNames);
    const lastName = randomElement(lastNames);
    const user = await prisma.users.create({
      data: {
        name: `${firstName} ${lastName}`,
        email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}${i}@vitalpulse.com`,
        phoneNumber: `+1${randomInt(200, 999)}${randomInt(100, 999)}${randomInt(1000, 9999)}`,
        password: hashedPassword
      }
    });
    users.push(user);
  }

  console.log('🏃 Creating activities...');
  const startDate = new Date('2024-01-01');
  const endDate = new Date();

  for (const user of users) {
    const activityCount = randomInt(50, 200);
    const activitiesData = [];
    for (let i = 0; i < activityCount; i++) {
      activitiesData.push({
        name: randomElement(activities),
        duration: randomInt(15, 120),
        calories: randomInt(50, 800),
        date: randomDate(startDate, endDate),
        userId: user.id
      });
    }
    await prisma.activity.createMany({ data: activitiesData });
  }

  console.log('🎯 Creating goals...');
  for (const user of users) {
    const goalCount = randomInt(10, 30);
    const goalsData = [];
    for (let i = 0; i < goalCount; i++) {
      const category = randomElement(Object.keys(goalTitles));
      const title = randomElement(goalTitles[category]);
      const target = randomInt(10, 100);
      const status = randomElement(statuses);
      const current = status === 'Completed' ? target : status === 'In Progress' ? randomInt(1, target - 1) : 0;

      goalsData.push({
        title: `${title} ${i}`,
        category,
        target,
        current,
        status,
        userId: user.id,
        createdAt: randomDate(startDate, endDate)
      });
    }
    await prisma.goal.createMany({ data: goalsData });
  }

  console.log('💊 Creating health metrics...');
  for (const user of users) {
    const metricCount = randomInt(100, 300);
    const metricsData = [];
    for (let i = 0; i < metricCount; i++) {
      const type = randomElement(['Water', 'Sleep', 'Mood']);
      let value;
      if (type === 'Water') value = randomInt(4, 12).toString();
      else if (type === 'Sleep') value = (randomInt(4, 10) + Math.random()).toFixed(1);
      else value = randomElement(moods);

      metricsData.push({
        type,
        value,
        date: randomDate(startDate, endDate),
        userId: user.id
      });
    }
    await prisma.healthMetric.createMany({ data: metricsData });
  }

  console.log('🏆 Creating achievements...');
  for (const user of users) {
    const achievementsData = [];
    for (const achievement of achievements) {
      const unlocked = Math.random() > 0.5;
      achievementsData.push({
        name: achievement.name,
        description: achievement.description,
        icon: achievement.icon,
        criteria: achievement.criteria,
        unlocked,
        unlockedAt: unlocked ? randomDate(startDate, endDate) : null,
        userId: user.id
      });
    }
    await prisma.achievement.createMany({ data: achievementsData });
  }

  console.log('🔥 Creating streaks...');
  for (const user of users) {
    const streakDays = randomInt(30, 90);
    const streakStart = new Date(endDate);
    streakStart.setDate(streakStart.getDate() - streakDays);

    for (let i = 0; i < streakDays; i++) {
      const date = new Date(streakStart);
      date.setDate(date.getDate() + i);
      
      try {
        await prisma.streak.create({
          data: {
            date,
            completed: Math.random() > 0.2,
            userId: user.id
          }
        });
      } catch (e) {
        // Skip duplicate dates
      }
    }
  }

  console.log('✅ Seed completed successfully!');
  console.log(`📊 Created:`);
  console.log(`   - ${users.length} users`);
  console.log(`   - ~${users.length * 125} activities`);
  console.log(`   - ~${users.length * 20} goals`);
  console.log(`   - ~${users.length * 200} health metrics`);
  console.log(`   - ${users.length * achievements.length} achievements`);
  console.log(`   - ~${users.length * 60} streak records`);
}

main()
  .catch((e) => {
    console.error('❌ Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
