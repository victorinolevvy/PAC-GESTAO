import { Router } from 'express';
import * as districtController from '../controllers/district.controller';

const router = Router();

router.post('/', districtController.createDistrict);
router.get('/', districtController.getDistricts);
router.get('/:id', districtController.getDistrictById);
router.put('/:id', districtController.updateDistrict);
router.delete('/:id', districtController.deleteDistrict);

export default router;
