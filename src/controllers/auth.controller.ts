import { Request, Response } from 'express';
import * as authService from '../services/auth.service';

export const register = async (req: Request, res: Response) => {
    try {
        const manager = await authService.registerManager(req.body);
        const { password, ...managerWithoutPassword } = manager;
        res.status(201).json(managerWithoutPassword);
    } catch (error: any) {
        res.status(500).json({ message: 'Failed to register manager', error: error.message });
    }
};

export const login = async (req: Request, res: Response) => {
    try {
        const result = await authService.loginManager(req.body);
        if (!result) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }
        res.status(200).json(result);
    } catch (error: any) {
        res.status(500).json({ message: 'Failed to login', error: error.message });
    }
};
