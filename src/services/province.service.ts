import { PrismaClient, Province } from '../generated/prisma';

const prisma = new PrismaClient();

export class ProvinceService {
  async create(data: { name: string }): Promise<Province> {
    return prisma.province.create({ data });
  }

  async findAll(): Promise<Province[]> {
    return prisma.province.findMany();
  }
}
