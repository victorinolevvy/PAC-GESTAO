import { Router } from 'express';
import * as rentController from '../controllers/rent.controller';

const router = Router();

router.get('/', rentController.getAllRents);
router.get('/:id', rentController.getRentById);
router.post('/', rentController.createRent);
router.put('/:id', rentController.updateRent);
router.delete('/:id', rentController.deleteRent);

export default router;
