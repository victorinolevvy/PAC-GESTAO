import { Request, Response } from 'express';
import { ProvinceService } from '../services/province.service';

const provinceService = new ProvinceService();

export class ProvinceController {
  async create(req: Request, res: Response) {
    try {
      const province = await provinceService.create(req.body);
      res.status(201).json(province);
    } catch (error) {
      res.status(500).json({ error: 'Failed to create province' });
    }
  }

  async findAll(req: Request, res: Response) {
    try {
      const provinces = await provinceService.findAll();
      res.status(200).json(provinces);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch provinces' });
    }
  }
}
