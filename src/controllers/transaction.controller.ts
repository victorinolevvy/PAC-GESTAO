import { Request, Response } from 'express';
import * as transactionService from '../services/transaction.service';
import { TransactionType } from '../generated/prisma';

export const getAllTransactions = async (req: Request, res: Response) => {
  try {
    const { gasStationId } = req.query;
    const transactions = await transactionService.getAllTransactions({
      gasStationId: gasStationId ? parseInt(gasStationId as string) : undefined,
    });
    res.status(200).json(transactions);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const createPaymentTransaction = async (req: Request, res: Response) => {
  try {
    const transaction = await transactionService.createCreditTransaction(req.body);
    res.status(201).json(transaction);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const getGasStationBalance = async (req: Request, res: Response) => {
    try {
      const { gasStationId } = req.params;
      const balance = await transactionService.getGasStationBalance(parseInt(gasStationId));
      res.status(200).json({ balance });
    } catch (error: any) {
      res.status(500).json({ message: error.message });
    }
};
