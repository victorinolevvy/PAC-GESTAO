import { Request, Response } from 'express';
import * as rentService from '../services/rent.service';

export const getAllRents = async (req: Request, res: Response) => {
  try {
    const data = await rentService.getAllRents();
    res.status(200).json(data);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const getRentById = async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    const data = await rentService.getRentById(id);
    if (data) {
      res.status(200).json(data);
    } else {
      res.status(404).json({ message: 'Rent not found' });
    }
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const createRent = async (req: Request, res: Response) => {
  try {
    const data = await rentService.createRent(req.body);
    res.status(201).json(data);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const updateRent = async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    const data = await rentService.updateRent(id, req.body);
    res.status(200).json(data);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteRent = async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    await rentService.deleteRent(id);
    res.status(204).send();
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};
