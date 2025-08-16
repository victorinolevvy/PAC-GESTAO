import { PrismaClient, District } from '../generated/prisma';

const prisma = new PrismaClient();

export const createDistrict = async (data: { name: string; provinceId: number }): Promise<District> => {
  return prisma.district.create({
    data,
  });
};

export const getDistricts = async (): Promise<District[]> => {
  return prisma.district.findMany({
    include: {
      province: true,
    },
  });
};

export const getDistrictById = async (id: number): Promise<District | null> => {
  return prisma.district.findUnique({
    where: { id },
    include: {
      province: true,
    },
  });
};

export const updateDistrict = async (id: number, data: Partial<{ name: string; provinceId: number }>): Promise<District | null> => {
  return prisma.district.update({
    where: { id },
    data,
  });
};

export const deleteDistrict = async (id: number): Promise<District | null> => {
  return prisma.district.delete({
    where: { id },
  });
};
