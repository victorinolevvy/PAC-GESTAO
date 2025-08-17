import { Router } from 'express';
import { getTransactionReport } from '../controllers/report.controller';

const router = Router();

router.get('/:gasStationId', getTransactionReport);

export default router;
