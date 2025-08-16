import { Router } from 'express';
import * as managerController from '../controllers/manager.controller';

const router = Router();

router.post('/', managerController.createManager);
router.get('/', managerController.getManagers);
router.get('/:id', managerController.getManagerById);
router.put('/:id', managerController.updateManager);
router.delete('/:id', managerController.deleteManager);

export default router;
