import { PrismaClient, Prisma, TransactionType } from '../generated/prisma';

const prisma = new PrismaClient();

interface GetAllTransactionsDTO {
  gasStationId?: number;
}

export const getAllTransactions = async ({ gasStationId }: GetAllTransactionsDTO) => {
  return prisma.transaction.findMany({
    where: {
      gasStationId,
    },
    orderBy: {
      date: 'desc',
    },
  });
};

export const createCreditTransaction = async (data: Prisma.TransactionUncheckedCreateInput) => {
  return prisma.transaction.create({
    data: {
      ...data,
      type: TransactionType.CREDIT,
    },
  });
};

export const getGasStationBalance = async (gasStationId: number) => {
    const { _sum: credits } = await prisma.transaction.aggregate({
      _sum: { amount: true },
      where: { gasStationId, type: TransactionType.CREDIT },
    });
  
    const { _sum: debits } = await prisma.transaction.aggregate({
      _sum: { amount: true },
      where: { gasStationId, type: TransactionType.DEBIT },
    });
  
    const balance = (credits?.amount || 0) - (debits?.amount || 0);
    return balance;
};
