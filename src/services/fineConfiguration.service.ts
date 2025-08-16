import { PrismaClient } from '../generated/prisma';
import { FineConfiguration, Prisma } from '../generated/prisma';

const prisma = new PrismaClient();

export const getAllFineConfigurations = async () => {
  return prisma.fineConfiguration.findMany({
    orderBy: {
      daysAfterDueDate: 'asc',
    },
  });
};

export const getFineConfigurationById = async (id: number) => {
  return prisma.fineConfiguration.findUnique({
    where: { id },
  });
};

export const createFineConfiguration = async (data: Prisma.FineConfigurationCreateInput) => {
  return prisma.fineConfiguration.create({
    data,
  });
};

export const updateFineConfiguration = async (id: number, data: Prisma.FineConfigurationUpdateInput) => {
  return prisma.fineConfiguration.update({
    where: { id },
    data,
  });
};

export const deleteFineConfiguration = async (id: number) => {
  return prisma.fineConfiguration.delete({
    where: { id },
  });
};
