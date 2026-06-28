import { Router } from 'express';
import authRoutes from './auth.routes';
import userRoutes from './user.routes';
import organizationRoutes from './organization.routes';
import projectRoutes from './project.routes';
import taskRoutes from './task.routes';
import sprintRoutes from './sprint.routes';
import crmRoutes from './crm.routes';
import hrRoutes from './hr.routes';
import financeRoutes from './finance.routes';
import analyticsRoutes from './analytics.routes';

const router = Router();

router.use('/auth', authRoutes);
router.use('/users', userRoutes);
router.use('/organizations', organizationRoutes);
router.use('/projects', projectRoutes);
router.use('/tasks', taskRoutes);
router.use('/sprints', sprintRoutes);
router.use('/crm', crmRoutes);
router.use('/hr', hrRoutes);
router.use('/finance', financeRoutes);
router.use('/analytics', analyticsRoutes);

export default router;
