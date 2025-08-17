import { Router } from 'express';
import * as transactionController from '../controllers/transaction.controller';

const router = Router();

router.get('/', transactionController.getAllTransactions);
router.post('/', transactionController.createPaymentTransaction);
router.get('/balance/:gasStationId', transactionController.getGasStationBalance);

export default router;
