import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  await prisma.booking.deleteMany();

  await prisma.booking.createMany({
    data: [
      { date: new Date('2026-03-20'), time: '08:00', members: 2 },
      { date: new Date('2026-03-20'), time: '18:30', members: 4 },
      { date: new Date('2026-03-21'), time: '10:15', members: 3 },
    ],
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
