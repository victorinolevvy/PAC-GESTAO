import { Router } from 'express';
import * as taskController from '../controllers/task.controller';

const router = Router();

router.post('/run', taskController.runTasks);

export default router;
