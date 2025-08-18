import { Router } from 'express';
import * as authController from '../controllers/auth.controller';
import { validate } from '../middleware/validation.middleware';
import { registerManagerSchema, loginManagerSchema } from '../validators/auth.validator';

const router = Router();

router.post('/register', validate(registerManagerSchema), authController.register);
router.post('/login', validate(loginManagerSchema), authController.login);

export default router;
