import { Request, Response } from 'express';
import * as stationManagerService from '../services/stationManager.service';

export const getAllStationManagers = async (req: Request, res: Response) => {
  try {
    const data = await stationManagerService.getAllStationManagers();
    res.status(200).json(data);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const getStationManagerById = async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    const data = await stationManagerService.getStationManagerById(id);
    if (data) {
      res.status(200).json(data);
    } else {
      res.status(404).json({ message: 'StationManager not found' });
    }
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const createStationManager = async (req: Request, res: Response) => {
  try {
    const data = await stationManagerService.createStationManager(req.body);
    res.status(201).json(data);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const updateStationManager = async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    const data = await stationManagerService.updateStationManager(id, req.body);
    res.status(200).json(data);
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteStationManager = async (req: Request, res: Response) => {
  try {
    const id = parseInt(req.params.id);
    await stationManagerService.deleteStationManager(id);
    res.status(204).send();
  } catch (error: any) {
    res.status(500).json({ message: error.message });
  }
};
