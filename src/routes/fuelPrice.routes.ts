import { Router } from 'express';
import * as fuelPriceController from '../controllers/fuelPrice.controller';

const router = Router();

router.get('/', fuelPriceController.getAllFuelPrices);
router.get('/:id', fuelPriceController.getFuelPriceById);
router.post('/', fuelPriceController.createFuelPrice);
router.put('/:id', fuelPriceController.updateFuelPrice);
router.delete('/:id', fuelPriceController.deleteFuelPrice);

export default router;
