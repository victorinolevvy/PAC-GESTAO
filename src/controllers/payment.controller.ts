import { Request, Response } from 'express';
import * as paymentService from '../services/payment.service';

export const getAllPayments = async (req: Request, res: Response) => {
  try {
    const data = await paymentService.getAllPayments();
    res.status(200).json(data);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const getPaymentById = async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    const data = await paymentService.getPaymentById(id);
    if (data) {
      res.status(200).json(data);
    } else {
      res.status(404).json({ message: 'Payment not found' });
    }
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const createPayment = async (req: Request, res: Response) => {
  try {
    const data = await paymentService.createPayment(req.body);
    res.status(201).json(data);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const updatePayment = async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    const data = await paymentService.updatePayment(id, req.body);
    res.status(200).json(data);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const deletePayment = async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    await paymentService.deletePayment(id);
    res.status(204).send();
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const uploadPaymentProof = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { filename } = req.file as Express.Multer.File;

    const payment = await paymentService.addPaymentProof({
      paymentId: parseInt(id),
      proofFileName: filename,
    });

    res.status(200).json(payment);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};
