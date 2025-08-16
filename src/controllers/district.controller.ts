import { Request, Response } from 'express';
import * as districtService from '../services/district.service';

export const createDistrict = async (req: Request, res: Response) => {
  try {
    const district = await districtService.createDistrict(req.body);
    res.status(201).json(district);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create district' });
  }
};

export const getDistricts = async (req: Request, res: Response) => {
  try {
    const districts = await districtService.getDistricts();
    res.status(200).json(districts);
  } catch (error) {
    res.status(500).json({ error: 'Failed to get districts' });
  }
};

export const getDistrictById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const district = await districtService.getDistrictById(Number(id));
    if (district) {
      res.status(200).json(district);
    } else {
      res.status(404).json({ error: 'District not found' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Failed to get district' });
  }
};

export const updateDistrict = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const district = await districtService.updateDistrict(Number(id), req.body);
    if (district) {
      res.status(200).json(district);
    } else {
      res.status(404).json({ error: 'District not found' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Failed to update district' });
  }
};

export const deleteDistrict = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const district = await districtService.deleteDistrict(Number(id));
    if (district) {
      res.status(200).json({ message: 'District deleted successfully' });
    } else {
      res.status(404).json({ error: 'District not found' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete district' });
  }
};
