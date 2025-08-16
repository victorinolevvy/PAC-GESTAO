import { Router } from 'express';
import * as administrativePostController from '../controllers/administrativePost.controller';

const router = Router();

router.post('/', administrativePostController.createAdministrativePost);
router.get('/', administrativePostController.getAdministrativePosts);
router.get('/:id', administrativePostController.getAdministrativePostById);
router.put('/:id', administrativePostController.updateAdministrativePost);
router.delete('/:id', administrativePostController.deleteAdministrativePost);

export default router;
