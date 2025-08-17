import { PrismaClient, TransactionType } from '../src/generated/prisma';

const prisma = new PrismaClient();

async function main() {
  console.log('Start seeding for fine test...');

  // 1. Clean up previous data in the correct order
  await prisma.transaction.deleteMany({});
  await prisma.fuelPrice.deleteMany({});
  await prisma.rent.deleteMany({});
  await prisma.stationManager.deleteMany({});
  await prisma.manager.deleteMany({});
  await prisma.gasStation.deleteMany({});
  await prisma.fineConfiguration.deleteMany({});
  await prisma.administrativePost.deleteMany({});
  await prisma.district.deleteMany({});
  await prisma.province.deleteMany({});
  console.log('Cleaned up previous data.');

  // 2. Create Province, District, and Administrative Post
  const province = await prisma.province.create({
    data: { name: 'Maputo Província' },
  });
  const district = await prisma.district.create({
    data: { name: 'Matola', provinceId: province.id },
  });
  const adminPost = await prisma.administrativePost.create({
    data: { name: 'Matola-Sede', districtId: district.id },
  });

  // 3. Create a Gas Station
  const gasStation = await prisma.gasStation.create({
    data: {
      name: 'Posto de Teste para Multa',
      administrativePostId: adminPost.id,
    },
  });
  console.log(`Created gas station: ${gasStation.name} (ID: ${gasStation.id})`);

  // 4. Create a Rent for the Gas Station
  const rent = await prisma.rent.create({
    data: {
      gasStationId: gasStation.id,
      amount: 100000, // Rent amount of 100,000
      startDate: new Date('2025-07-01'),
    },
  });
  console.log(`Created rent of ${rent.amount} for gas station ID ${gasStation.id}`);

  // 5. Create a DEBIT transaction for last month's rent
  // We set the date to last month to make it overdue.
  const lastMonth = new Date();
  lastMonth.setMonth(lastMonth.getMonth() - 1);
  
  const rentDebit = await prisma.transaction.create({
    data: {
      gasStationId: gasStation.id,
      type: TransactionType.DEBIT,
      amount: rent.amount,
      description: `Aluguer Mensal - ${lastMonth.getMonth() + 1}/${lastMonth.getFullYear()}`,
      date: new Date(lastMonth.getFullYear(), lastMonth.getMonth(), 26), // 26th of last month
    },
  });
  console.log(`Created overdue rent debit for last month: ${rentDebit.description}`);

  // 6. Create Fine Configurations
  await prisma.fineConfiguration.createMany({
    data: [
      { daysAfterDueDate: 5, percentage: 2, isActive: true },
      { daysAfterDueDate: 10, percentage: 5, isActive: true },
      { daysAfterDueDate: 15, percentage: 10, isActive: true },
    ],
  });
  console.log('Created fine configurations.');

  console.log('Seeding for fine test finished.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
