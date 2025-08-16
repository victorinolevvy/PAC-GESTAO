import { Request, Response } from 'express';
import * as administrativePostService from '../services/administrativePost.service';

export const createAdministrativePost = async (req: Request, res: Response) => {
  try {
    const administrativePost = await administrativePostService.createAdministrativePost(req.body);
    res.status(201).json(administrativePost);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create administrative post' });
  }
};

export const getAdministrativePosts = async (req: Request, res: Response) => {
  try {
    const administrativePosts = await administrativePostService.getAdministrativePosts();
    res.status(200).json(administrativePosts);
  } catch (error) {
    res.status(500).json({ error: 'Failed to get administrative posts' });
  }
};

export const getAdministrativePostById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const administrativePost = await administrativePostService.getAdministrativePostById(Number(id));
    if (administrativePost) {
      res.status(200).json(administrativePost);
    } else {
      res.status(404).json({ error: 'Administrative post not found' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Failed to get administrative post' });
  }
};

export const updateAdministrativePost = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const administrativePost = await administrativePostService.updateAdministrativePost(Number(id), req.body);
    if (administrativePost) {
      res.status(200).json(administrativePost);
    } else {
      res.status(404).json({ error: 'Administrative post not found' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Failed to update administrative post' });
  }
};

export const deleteAdministrativePost = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const administrativePost = await administrativePostService.deleteAdministrativePost(Number(id));
    if (administrativePost) {
      res.status(200).json({ message: 'Administrative post deleted successfully' });
    } else {
      res.status(404).json({ error: 'Administrative post not found' });
    }
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete administrative post' });
  }
};
