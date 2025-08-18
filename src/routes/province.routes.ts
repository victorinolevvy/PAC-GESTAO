import { Router } from 'express';
import { ProvinceController } from '../controllers';
import { validate } from '../middleware/validation.middleware';
import { createProvinceSchema, updateProvinceSchema, provinceIdSchema } from '../validators/province.validator';

const router = Router();
const provinceController = new ProvinceController();

router.post('/', validate(createProvinceSchema), provinceController.create);
router.get('/', provinceController.findAll);
router.get('/:id', validate(provinceIdSchema), provinceController.findOne);
router.put('/:id', validate(updateProvinceSchema), provinceController.update);
router.delete('/:id', validate(provinceIdSchema), provinceController.delete);

export default router;
