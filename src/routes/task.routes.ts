import { Router } from 'express';
import * as taskController from '../controllers/task.controller';

const router = Router();

router.post('/apply-fines', taskController.applyFines);

export default router;
