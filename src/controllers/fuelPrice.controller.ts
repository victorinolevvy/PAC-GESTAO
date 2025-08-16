import { Request, Response } from 'express';
import * as fuelPriceService from '../services/fuelPrice.service';

export const getAllFuelPrices = async (req: Request, res: Response) => {
  try {
    const data = await fuelPriceService.getAllFuelPrices();
    res.status(200).json(data);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const getFuelPriceById = async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    const data = await fuelPriceService.getFuelPriceById(id);
    if (data) {
      res.status(200).json(data);
    } else {
      res.status(404).json({ message: 'FuelPrice not found' });
    }
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const createFuelPrice = async (req: Request, res: Response) => {
  try {
    const data = await fuelPriceService.createFuelPrice(req.body);
    res.status(201).json(data);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const updateFuelPrice = async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    const data = await fuelPriceService.updateFuelPrice(id, req.body);
    res.status(200).json(data);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteFuelPrice = async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    await fuelPriceService.deleteFuelPrice(id);
    res.status(204).send();
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};
