import { Request, Response } from 'express';
import * as gasStationService from '../services/gasStation.service';

export const createGasStation = async (req: Request, res: Response) => {
  try {
    const gasStation = await gasStationService.createGasStation(req.body);
    res.status(201).json(gasStation);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create gas station' });
  }
};

export const getGasStations = async (req: Request, res: Response) => {
  try {
    const gasStations = await gasStationService.getGasStations();
    res.status(200).json(gasStations);
  } catch (error) {
    res.status(500).json({ error: 'Failed to get gas stations' });
  }
};

export const getGasStationById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const gasStation = await gasStationService.getGasStationById(Number(id));
    if (gasStation) {
      res.status(200).json(gasStation);
    } else {
      res.status(404).json({ error: 'Gas station not found' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Failed to get gas station' });
  }
};

export const updateGasStation = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const gasStation = await gasStationService.updateGasStation(Number(id), req.body);
    if (gasStation) {
      res.status(200).json(gasStation);
    } else {
      res.status(404).json({ error: 'Gas station not found' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Failed to update gas station' });
  }
};

export const deleteGasStation = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const gasStation = await gasStationService.deleteGasStation(Number(id));
    if (gasStation) {
      res.status(200).json({ message: 'Gas station deleted successfully' });
    } else {
      res.status(404).json({ error: 'Gas station not found' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete gas station' });
  }
};
