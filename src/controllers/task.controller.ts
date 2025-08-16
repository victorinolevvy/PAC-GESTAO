import { Request, Response } from 'express';
import * as taskService from '../services/task.service';

export const applyFines = async (req: Request, res: Response) => {
  try {
    const result = await taskService.applyFinesForOverduePayments();
    res.status(200).json({ message: 'Fine application process completed.', ...result });
  } catch (error: any) {
    res.status(500).json({ message: 'Failed to apply fines.', error: error.message });
  }
};
