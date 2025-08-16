import { Router } from 'express';
import { ProvinceController } from '../controllers';

const router = Router();
const provinceController = new ProvinceController();

router.post('/provinces', provinceController.create);
router.get('/provinces', provinceController.findAll);

export default router;
