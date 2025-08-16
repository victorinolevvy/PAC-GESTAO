import { Router } from 'express';
import multer from 'multer';
import * as paymentController from '../controllers/payment.controller';
import uploadConfig from '../config/multer';

const router = Router();
const upload = multer(uploadConfig);

router.get('/', paymentController.getAllPayments);
router.get('/:id', paymentController.getPaymentById);
router.post('/', paymentController.createPayment);
router.put('/:id', paymentController.updatePayment);
router.delete('/:id', paymentController.deletePayment);

router.post(
  '/:id/proof',
  upload.single('proof'),
  paymentController.uploadPaymentProof,
);

export default router;
