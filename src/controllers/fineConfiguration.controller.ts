import { Request, Response } from 'express';
import * as fineConfigurationService from '../services/fineConfiguration.service';

export const getAllFineConfigurations = async (req: Request, res: Response) => {
  try {
    const data = await fineConfigurationService.getAllFineConfigurations();
    res.status(200).json(data);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const getFineConfigurationById = async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    const data = await fineConfigurationService.getFineConfigurationById(id);
    if (data) {
      res.status(200).json(data);
    } else {
      res.status(404).json({ message: 'FineConfiguration not found' });
    }
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const createFineConfiguration = async (req: Request, res: Response) => {
  try {
    const data = await fineConfigurationService.createFineConfiguration(req.body);
    res.status(201).json(data);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const updateFineConfiguration = async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    const data = await fineConfigurationService.updateFineConfiguration(id, req.body);
    res.status(200).json(data);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteFineConfiguration = async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    await fineConfigurationService.deleteFineConfiguration(id);
    res.status(204).send();
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};
