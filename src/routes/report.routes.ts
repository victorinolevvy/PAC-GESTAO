import { Router } from 'express';
import * as reportController from '../controllers/report.controller';

const router = Router();

router.get('/payments', reportController.generatePaymentsReport);

export default router;
