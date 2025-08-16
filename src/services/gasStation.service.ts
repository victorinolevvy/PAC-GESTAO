import { PrismaClient, GasStation } from '../generated/prisma';

const prisma = new PrismaClient();

export const createGasStation = async (data: { name: string; administrativePostId: number }): Promise<GasStation> => {
  return prisma.gasStation.create({
    data,
  });
};

export const getGasStations = async (): Promise<GasStation[]> => {
  return prisma.gasStation.findMany({
    include: {
      administrativePost: true,
    },
  });
};

export const getGasStationById = async (id: number): Promise<GasStation | null> => {
  return prisma.gasStation.findUnique({
    where: { id },
    include: {
      administrativePost: true,
    },
  });
};

export const updateGasStation = async (id: number, data: Partial<{ name: string; administrativePostId: number }>): Promise<GasStation | null> => {
  return prisma.gasStation.update({
    where: { id },
    data,
  });
};

export const deleteGasStation = async (id: number): Promise<GasStation | null> => {
  return prisma.gasStation.delete({
    where: { id },
  });
};
