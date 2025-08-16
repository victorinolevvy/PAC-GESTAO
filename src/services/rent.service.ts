import { PrismaClient } from '../generated/prisma';
import { Rent, Prisma } from '../generated/prisma';

const prisma = new PrismaClient();

export const getAllRents = async () => {
  return prisma.rent.findMany({
    include: {
      gasStation: true,
    },
  });
};

export const getRentById = async (id: number) => {
  return prisma.rent.findUnique({
    where: { id },
    include: {
      gasStation: true,
    },
  });
};

export const createRent = async (data: Prisma.RentCreateInput) => {
    const gasStationId = (data.gasStation as Prisma.GasStationCreateNestedOneWithoutRentsInput)
    ?.connect?.id;

  if (!gasStationId) {
    throw new Error('gasStationId must be provided when creating a Rent');
  }

  return prisma.$transaction(async (tx) => {
    const currentActive = await tx.rent.findFirst({
      where: {
        gasStationId: gasStationId,
        endDate: null,
      },
    });

    if (currentActive) {
      await tx.rent.update({
        where: { id: currentActive.id },
        data: { endDate: new Date() },
      });
    }

    return tx.rent.create({
      data,
    });
  });
};


export const updateRent = async (id: number, data: Prisma.RentUpdateInput) => {
  return prisma.rent.update({
    where: { id },
    data,
  });
};

export const deleteRent = async (id: number) => {
  return prisma.rent.delete({
    where: { id },
  });
};
