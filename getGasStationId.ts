import { PrismaClient } from './src/generated/prisma';

const prisma = new PrismaClient();

async function main() {
  const gasStation = await prisma.gasStation.findFirst();
  if (gasStation) {
    console.log(gasStation.id);
  } else {
    console.log('No gas stations found. Please seed the database.');
  }
}

main()
  .catch((e) => {
    throw e;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
