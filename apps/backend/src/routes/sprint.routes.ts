import { Router } from 'express';
import { SprintController } from '../controllers/sprint.controller';
import { authenticate } from '../middleware/authenticate';

const router = Router();
const ctrl = new SprintController();

router.use(authenticate);

router.get('/', ctrl.list);
router.post('/', ctrl.create);
router.get('/:id', ctrl.getById);
router.patch('/:id', ctrl.update);
router.delete('/:id', ctrl.remove);
router.post('/:id/start', ctrl.start);
router.post('/:id/complete', ctrl.complete);

export default router;
