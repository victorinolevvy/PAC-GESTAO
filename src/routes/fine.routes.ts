import { Router } from 'express';
import * as fineController from '../controllers/fine.controller';

const router = Router();

router.get('/', fineController.getAllFines);
router.get('/:id', fineController.getFineById);
router.post('/', fineController.createFine);
router.put('/:id', fineController.updateFine);
router.delete('/:id', fineController.deleteFine);

export default router;
