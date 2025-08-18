import { PrismaClient } from '../src/generated/prisma';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Start seeding ...');

  // Hash password
  const password = 'password123';
  const hashedPassword = await bcrypt.hash(password, 10);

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
      username: 'johndoe',
      email: 'john.doe@example.com',
      phone: '841234567',
      password: hashedPassword,
    },
  });

  console.log('Created manager with username: johndoe and password: password123');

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
      gasStationId: gasStation.id,
      managerId: manager.id,
      startDate: new Date(),
    },
  });

  console.log('Seeding finished.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
