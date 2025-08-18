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

  async findOne(req: Request, res: Response) {
    try {
      const id = parseInt(req.params.id, 10);
      const province = await provinceService.findOneById(id);
      if (province) {
        res.status(200).json(province);
      } else {
        res.status(404).json({ error: 'Province not found' });
      }
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch province' });
    }
  }

  async update(req: Request, res: Response) {
    try {
      const id = parseInt(req.params.id, 10);
      const province = await provinceService.update(id, req.body);
      if (province) {
        res.status(200).json(province);
      } else {
        res.status(404).json({ error: 'Province not found' });
      }
    } catch (error) {
      res.status(500).json({ error: 'Failed to update province' });
    }
  }

  async delete(req: Request, res: Response) {
    try {
      const id = parseInt(req.params.id, 10);
      await provinceService.delete(id);
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: 'Failed to delete province' });
    }
  }
}
