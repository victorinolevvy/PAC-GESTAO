import { PrismaClient } from '../generated/prisma';
import { StationManager, Prisma } from '../generated/prisma';

const prisma = new PrismaClient();

export const getAllStationManagers = async () => {
  return prisma.stationManager.findMany({
    include: {
      manager: true,
      gasStation: true,
    },
  });
};

export const getStationManagerById = async (id: number) => {
  return prisma.stationManager.findUnique({
    where: { id },
    include: {
      manager: true,
      gasStation: true,
    },
  });
};

export const createStationManager = async (data: Prisma.StationManagerCreateInput) => {
  const gasStationId = (data.gasStation as Prisma.GasStationCreateNestedOneWithoutStationManagersInput)
    ?.connect?.id;

  if (!gasStationId) {
    throw new Error('gasStationId must be provided when creating a StationManager');
  }

  return prisma.$transaction(async (tx) => {
    const currentActive = await tx.stationManager.findFirst({
      where: {
        gasStationId: gasStationId,
        endDate: null,
      },
    });

    if (currentActive) {
      await tx.stationManager.update({
        where: { id: currentActive.id },
        data: { endDate: new Date() },
      });
    }

    return tx.stationManager.create({
      data,
    });
  });
};

export const updateStationManager = async (id: number, data: Prisma.StationManagerUpdateInput) => {
  return prisma.stationManager.update({
    where: { id },
    data,
  });
};

export const deleteStationManager = async (id: number) => {
  return prisma.stationManager.delete({
    where: { id },
  });
};
