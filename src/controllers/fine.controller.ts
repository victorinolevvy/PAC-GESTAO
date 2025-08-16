import { Request, Response } from 'express';
import * as fineService from '../services/fine.service';

export const getAllFines = async (req: Request, res: Response) => {
  try {
    const data = await fineService.getAllFines();
    res.status(200).json(data);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const getFineById = async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    const data = await fineService.getFineById(id);
    if (data) {
      res.status(200).json(data);
    } else {
      res.status(404).json({ message: 'Fine not found' });
    }
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const createFine = async (req: Request, res: Response) => {
  try {
    const data = await fineService.createFine(req.body);
    res.status(201).json(data);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const updateFine = async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    const data = await fineService.updateFine(id, req.body);
    res.status(200).json(data);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteFine = async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    await fineService.deleteFine(id);
    res.status(204).send();
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};
