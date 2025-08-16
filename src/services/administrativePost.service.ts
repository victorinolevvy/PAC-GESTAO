import { PrismaClient, AdministrativePost } from '../generated/prisma';

const prisma = new PrismaClient();

export const createAdministrativePost = async (data: { name: string; districtId: number }): Promise<AdministrativePost> => {
  return prisma.administrativePost.create({
    data,
  });
};

export const getAdministrativePosts = async (): Promise<AdministrativePost[]> => {
  return prisma.administrativePost.findMany({
    include: {
      district: true,
    },
  });
};

export const getAdministrativePostById = async (id: number): Promise<AdministrativePost | null> => {
  return prisma.administrativePost.findUnique({
    where: { id },
    include: {
      district: true,
    },
  });
};

export const updateAdministrativePost = async (id: number, data: Partial<{ name: string; districtId: number }>): Promise<AdministrativePost | null> => {
  return prisma.administrativePost.update({
    where: { id },
    data,
  });
};

export const deleteAdministrativePost = async (id: number): Promise<AdministrativePost | null> => {
  return prisma.administrativePost.delete({
    where: { id },
  });
};
