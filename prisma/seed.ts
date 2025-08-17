import { PrismaClient } from '../src/generated/prisma';

const prisma = new PrismaClient();

async function main() {
  console.log('Start seeding ...');

  // Create Province
  const province = await prisma.province.create({
    data: {
      name: 'Maputo',
    },
  });

  // Create District
  const district = await prisma.district.create({
    data: {
      name: 'KaMpfumo',
      provinceId: province.id,
    },
  });

  // Create AdministrativePost
  const adminPost = await prisma.administrativePost.create({
    data: {
      name: 'Urban',
      districtId: district.id,
    },
  });

  // Create Manager
  const manager = await prisma.manager.create({
    data: {
      name: 'John Doe',
      email: 'john.doe@example.com',
      phone: '841234567',
    },
  });

  // Create GasStation
  const gasStation = await prisma.gasStation.create({
    data: {
      name: 'Galp - Av. 25 de Setembro',
      administrativePostId: adminPost.id,
    },
  });

  // Create StationManager
  await prisma.stationManager.create({
    data: {
      managerId: manager.id,
      gasStationId: gasStation.id,
      startDate: new Date(),
    },
  });

  // Create Rent
  await prisma.rent.create({
    data: {
        amount: 50000,
        startDate: new Date(),
        gasStationId: gasStation.id,
    }
  });

  // Create Fine Configuration
  await prisma.fineConfiguration.create({
    data: {
        daysAfterDueDate: 5,
        percentage: 2,
    }
  });

  // Create Fuel Price
  await prisma.fuelPrice.create({
    data: {
        price: 86.97,
        fuelType: "GASOLINE",
        gasStationId: gasStation.id,
    }
  })


  console.log('Seeding finished.');
  console.log(`Created gas station with ID: ${gasStation.id}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
