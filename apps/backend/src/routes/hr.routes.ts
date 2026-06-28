import { Router } from 'express';
import { EmployeeController } from '../controllers/hr/employee.controller';
import { LeaveController } from '../controllers/hr/leave.controller';
import { AttendanceController } from '../controllers/hr/attendance.controller';
import { authenticate } from '../middleware/authenticate';

const router = Router();
const employees = new EmployeeController();
const leaves = new LeaveController();
const attendance = new AttendanceController();

router.use(authenticate);

router.get('/employees', employees.list);
router.post('/employees', employees.create);
router.get('/employees/:id', employees.getById);
router.patch('/employees/:id', employees.update);

router.get('/leaves', leaves.list);
router.post('/leaves', leaves.create);
router.patch('/leaves/:id/approve', leaves.approve);
router.patch('/leaves/:id/reject', leaves.reject);

router.get('/attendance', attendance.list);
router.post('/attendance/check-in', attendance.checkIn);
router.post('/attendance/check-out', attendance.checkOut);

export default router;
