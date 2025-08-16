import { Router } from 'express';
import * as fineConfigurationController from '../controllers/fineConfiguration.controller';

const router = Router();

router.get('/', fineConfigurationController.getAllFineConfigurations);
router.get('/:id', fineConfigurationController.getFineConfigurationById);
router.post('/', fineConfigurationController.createFineConfiguration);
router.put('/:id', fineConfigurationController.updateFineConfiguration);
router.delete('/:id', fineConfigurationController.deleteFineConfiguration);

export default router;
