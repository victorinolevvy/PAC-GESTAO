import { PrismaClient } from '../generated/prisma';

const prisma = new PrismaClient();

export const applyFinesForOverduePayments = async () => {
  const today = new Date();
  const currentYear = today.getFullYear();
  const currentMonth = today.getMonth() + 1; // JavaScript months are 0-indexed

  // Determine the year and month for which payments are due
  let dueYear = currentYear;
  let dueMonth = currentMonth - 1;
  if (dueMonth === 0) {
    dueMonth = 12;
    dueYear -= 1;
  }

  const gasStations = await prisma.gasStation.findMany({
    include: {
      rents: {
        where: {
          endDate: null, // Active rent
        },
      },
    },
  });

  const fineConfigs = await prisma.fineConfiguration.findMany({
    where: { isActive: true },
    orderBy: { daysAfterDueDate: 'asc' },
  });

  let finesApplied = 0;
  let alreadyFined = 0;
  let noRentFound = 0;
  let paymentFound = 0;

  for (const station of gasStations) {
    const activeRent = station.rents[0];
    if (!activeRent) {
      noRentFound++;
      continue;
    }

    const payment = await prisma.payment.findUnique({
      where: {
        gasStationId_month_year: {
          gasStationId: station.id,
          month: dueMonth,
          year: dueYear,
        },
      },
    });

    if (payment) {
      paymentFound++;
      continue; // Payment was made
    }

    // Payment is overdue, calculate days late
    // The due date is the 5th of the current month
    const dueDate = new Date(currentYear, currentMonth - 1, 6); // Day 6, 00:00
    if (today < dueDate) {
      continue; // Not overdue yet
    }

    const daysOverdue = Math.floor((today.getTime() - dueDate.getTime()) / (1000 * 60 * 60 * 24)) + 1;

    const applicableFineConfig = fineConfigs.find(
      (config) => daysOverdue >= config.daysAfterDueDate
    );

    if (!applicableFineConfig) {
      continue; // No fine rule for this level of delay
    }

    const fineAmount = activeRent.amount * (applicableFineConfig.percentage / 100);

    // Check if a fine for this specific overdue payment already exists
    const existingFine = await prisma.fine.findFirst({
      where: {
        gasStationId: station.id,
        reason: {
          contains: `Atraso de`,
        },
        createdAt: {
          gte: new Date(dueYear, dueMonth - 1, 1),
          lt: new Date(dueYear, dueMonth, 1),
        },
      },
    });

    if (existingFine) {
      alreadyFined++;
      continue;
    }

    await prisma.fine.create({
      data: {
        amount: fineAmount,
        reason: `Atraso de ${daysOverdue} dias no pagamento da renda de ${dueMonth}/${dueYear}`,
        gasStationId: station.id,
      },
    });


    finesApplied++;
  }

  return { finesApplied, alreadyFined, noRentFound, paymentFound };
};
