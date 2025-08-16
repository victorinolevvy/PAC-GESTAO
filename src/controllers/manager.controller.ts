import { Request, Response } from 'express';
import * as managerService from '../services/manager.service';

export const createManager = async (req: Request, res: Response) => {
  try {
    const manager = await managerService.createManager(req.body);
    res.status(201).json(manager);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create manager' });
  }
};

export const getManagers = async (req: Request, res: Response) => {
  try {
    const managers = await managerService.getManagers();
    res.status(200).json(managers);
  } catch (error) {
    res.status(500).json({ error: 'Failed to get managers' });
  }
};

export const getManagerById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const manager = await managerService.getManagerById(Number(id));
    if (manager) {
      res.status(200).json(manager);
    } else {
      res.status(404).json({ error: 'Manager not found' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Failed to get manager' });
  }
};

export const updateManager = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const manager = await managerService.updateManager(Number(id), req.body);
    if (manager) {
      res.status(200).json(manager);
    } else {
      res.status(404).json({ error: 'Manager not found' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Failed to update manager' });
  }
};

export const deleteManager = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const manager = await managerService.deleteManager(Number(id));
    if (manager) {
      res.status(200).json({ message: 'Manager deleted successfully' });
    } else {
      res.status(404).json({ error: 'Manager not found' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete manager' });
  }
};
