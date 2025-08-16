import { Router } from 'express';
import * as stationManagerController from '../controllers/stationManager.controller';

const router = Router();

router.get('/', stationManagerController.getAllStationManagers);
router.get('/:id', stationManagerController.getStationManagerById);
router.post('/', stationManagerController.createStationManager);
router.put('/:id', stationManagerController.updateStationManager);
router.delete('/:id', stationManagerController.deleteStationManager);

export default router;
