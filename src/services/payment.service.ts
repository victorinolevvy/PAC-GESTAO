import { PrismaClient } from '../generated/prisma';
import { Payment, Prisma } from '../generated/prisma';

const prisma = new PrismaClient();

export const getAllPayments = async () => {
  return prisma.payment.findMany({
    include: {
      gasStation: true,
      stationManager: true,
      fine: true,
    },
  });
};

export const getPaymentById = async (id: number) => {
  return prisma.payment.findUnique({
    where: { id },
    include: {
      gasStation: true,
      stationManager: true,
      fine: true,
    },
  });
};

export const createPayment = async (data: Prisma.PaymentCreateInput) => {
  return prisma.payment.create({
    data,
  });
};

export const updatePayment = async (id: number, data: Prisma.PaymentUpdateInput) => {
  return prisma.payment.update({
    where: { id },
    data,
  });
};

interface AddPaymentProofDTO {
  paymentId: number;
  proofFileName: string;
}

export const addPaymentProof = async ({
  paymentId,
  proofFileName,
}: AddPaymentProofDTO) => {
  const payment = await prisma.payment.update({
    where: { id: paymentId },
    data: {
      paymentProofUrl: proofFileName,
    },
  });

  return payment;
};

export const deletePayment = async (id: number) => {
  return prisma.payment.delete({
    where: { id },
  });
};
