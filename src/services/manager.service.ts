import { PrismaClient, Manager } from '../generated/prisma';

const prisma = new PrismaClient();

export const createManager = async (data: Omit<Manager, 'id' | 'createdAt' | 'updatedAt' | 'stationManagers'>): Promise<Manager> => {
  return prisma.manager.create({
    data,
  });
};

export const getManagers = async (): Promise<Manager[]> => {
  return prisma.manager.findMany();
};

export const getManagerById = async (id: number): Promise<Manager | null> => {
  return prisma.manager.findUnique({
    where: { id },
  });
};

export const updateManager = async (id: number, data: Partial<{ name: string; email: string; phone?: string }>): Promise<Manager | null> => {
  return prisma.manager.update({
    where: { id },
    data,
  });
};

export const deleteManager = async (id: number): Promise<Manager | null> => {
  return prisma.manager.delete({
    where: { id },
  });
};
