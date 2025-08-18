import { PrismaClient, Province } from '../generated/prisma';

const prisma = new PrismaClient();

export class ProvinceService {
  async create(data: { name: string }): Promise<Province> {
    return prisma.province.create({ data });
  }

  async findAll(): Promise<Province[]> {
    return prisma.province.findMany();
  }

  async findOneById(id: number): Promise<Province | null> {
    return prisma.province.findUnique({ where: { id } });
  }

  async update(id: number, data: { name?: string }): Promise<Province | null> {
    return prisma.province.update({ where: { id }, data });
  }

  async delete(id: number): Promise<Province | null> {
    return prisma.province.delete({ where: { id } });
  }
}
