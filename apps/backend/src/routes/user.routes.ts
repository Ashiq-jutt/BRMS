import { Router } from 'express';
import { UserController } from '../controllers/user.controller';
import { authenticate } from '../middleware/authenticate';
import { authorize } from '../middleware/authorize';

const router = Router();
const ctrl = new UserController();

router.use(authenticate);

router.get('/', authorize('admin', 'super_admin'), ctrl.list);
router.get('/:id', ctrl.getById);
router.patch('/:id', ctrl.update);
router.delete('/:id', authorize('admin', 'super_admin'), ctrl.remove);
router.post('/:id/avatar', ctrl.uploadAvatar);

export default router;
