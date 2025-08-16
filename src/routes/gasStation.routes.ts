import { Router } from 'express';
import * as gasStationController from '../controllers/gasStation.controller';

const router = Router();

router.post('/', gasStationController.createGasStation);
router.get('/', gasStationController.getGasStations);
router.get('/:id', gasStationController.getGasStationById);
router.put('/:id', gasStationController.updateGasStation);
router.delete('/:id', gasStationController.deleteGasStation);

export default router;
