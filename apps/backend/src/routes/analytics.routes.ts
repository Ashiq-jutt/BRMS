import { Router } from 'express';
import { AnalyticsController } from '../controllers/analytics.controller';
import { authenticate } from '../middleware/authenticate';

const router = Router();
const ctrl = new AnalyticsController();

router.use(authenticate);

router.get('/overview', ctrl.overview);
router.get('/team-performance', ctrl.teamPerformance);
router.get('/project-health', ctrl.projectHealth);
router.get('/revenue', ctrl.revenue);
router.get('/resource-utilization', ctrl.resourceUtilization);

export default router;
