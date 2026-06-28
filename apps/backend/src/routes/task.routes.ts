import { Router } from 'express';
import { TaskController } from '../controllers/task.controller';
import { authenticate } from '../middleware/authenticate';

const router = Router();
const ctrl = new TaskController();

router.use(authenticate);

router.get('/', ctrl.list);
router.post('/', ctrl.create);
router.get('/:id', ctrl.getById);
router.patch('/:id', ctrl.update);
router.delete('/:id', ctrl.remove);
router.post('/:id/assignees', ctrl.addAssignee);
router.delete('/:id/assignees/:userId', ctrl.removeAssignee);
router.get('/:id/comments', ctrl.listComments);
router.post('/:id/comments', ctrl.addComment);
router.post('/:id/time-entries', ctrl.logTime);
router.get('/:id/time-entries', ctrl.listTimeEntries);
router.post('/:id/subtasks', ctrl.addSubtask);
router.patch('/:id/position', ctrl.updatePosition);

export default router;
