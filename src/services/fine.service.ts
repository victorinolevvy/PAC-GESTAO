import { PrismaClient } from '../generated/prisma';
import { Fine, Prisma } from '../generated/prisma';

const prisma = new PrismaClient();

export const getAllFines = async () => {
  return prisma.fine.findMany({
    include: {
      gasStation: true,
      payment: true,
    },
  });
};

export const getFineById = async (id: number) => {
  return prisma.fine.findUnique({
    where: { id },
    include: {
      gasStation: true,
      payment: true,
    },
  });
};

export const createFine = async (data: Prisma.FineCreateInput) => {
  return prisma.fine.create({
    data,
  });
};

export const updateFine = async (id: number, data: Prisma.FineUpdateInput) => {
  return prisma.fine.update({
    where: { id },
    data,
  });
};

export const deleteFine = async (id: number) => {
  return prisma.fine.delete({
    where: { id },
  });
};
