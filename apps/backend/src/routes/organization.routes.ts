import { Router } from 'express';
import { OrganizationController } from '../controllers/organization.controller';
import { authenticate } from '../middleware/authenticate';
import { authorize } from '../middleware/authorize';

const router = Router();
const ctrl = new OrganizationController();

router.use(authenticate);

router.get('/:id', ctrl.getById);
router.patch('/:id', authorize('admin', 'super_admin'), ctrl.update);
router.get('/:id/departments', ctrl.listDepartments);
router.post('/:id/departments', authorize('admin', 'super_admin'), ctrl.createDepartment);
router.get('/:id/teams', ctrl.listTeams);
router.post('/:id/teams', authorize('admin', 'super_admin'), ctrl.createTeam);
router.get('/:id/members', ctrl.listMembers);
router.post('/:id/invite', authorize('admin', 'super_admin'), ctrl.inviteMember);

export default router;
