import { Router } from 'express';
import * as taskController from '../controllers/task.controller';
import { authorize } from '../middleware/auth.middleware';
import { Role } from '../generated/prisma';

const router = Router();

router.post('/run', authorize([Role.ADMIN]), taskController.runTasks);

export default router;
