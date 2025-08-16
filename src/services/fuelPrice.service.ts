import { PrismaClient } from '../generated/prisma';
import { FuelPrice, Prisma } from '../generated/prisma';

const prisma = new PrismaClient();

export const getAllFuelPrices = async () => {
  return prisma.fuelPrice.findMany({
    include: {
      gasStation: true,
    },
  });
};

export const getFuelPriceById = async (id: number) => {
  return prisma.fuelPrice.findUnique({
    where: { id },
    include: {
      gasStation: true,
    },
  });
};

export const createFuelPrice = async (data: Prisma.FuelPriceCreateInput) => {
  const gasStationId = (data.gasStation as Prisma.GasStationCreateNestedOneWithoutFuelPricesInput)
    ?.connect?.id;
  const fuelType = data.fuelType;

  if (!gasStationId) {
    throw new Error('gasStationId must be provided when creating a FuelPrice');
  }

  return prisma.$transaction(async (tx) => {
    const currentActive = await tx.fuelPrice.findFirst({
      where: {
        gasStationId: gasStationId,
        fuelType: fuelType,
        endDate: null,
      },
    });

    if (currentActive) {
      await tx.fuelPrice.update({
        where: { id: currentActive.id },
        data: { endDate: new Date() },
      });
    }

    return tx.fuelPrice.create({
      data,
    });
  });
};

export const updateFuelPrice = async (id: number, data: Prisma.FuelPriceUpdateInput) => {
  return prisma.fuelPrice.update({
    where: { id },
    data,
  });
};

export const deleteFuelPrice = async (id: number) => {
  return prisma.fuelPrice.delete({
    where: { id },
  });
};
