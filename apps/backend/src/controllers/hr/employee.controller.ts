import { Request, Response, NextFunction } from 'express';
import { prisma } from '../../lib/prisma';
import { AppError } from '../../lib/AppError';

export class EmployeeController {
  list = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const employees = await prisma.employee.findMany({
        where: { organizationId: req.user!.organizationId, isActive: true },
        include: { user: { select: { id: true, name: true, email: true, avatar: true } } },
      });
      res.json({ success: true, data: employees });
    } catch (err) { next(err); }
  };

  create = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const employee = await prisma.employee.create({ data: { ...req.body, organizationId: req.user!.organizationId } });
      res.status(201).json({ success: true, data: employee });
    } catch (err) { next(err); }
  };

  getById = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const employee = await prisma.employee.findFirst({
        where: { id: req.params.id, organizationId: req.user!.organizationId },
        include: { user: true, leaveRequests: true, attendance: { take: 30, orderBy: { date: 'desc' } } },
      });
      if (!employee) return next(new AppError('Employee not found', 404));
      res.json({ success: true, data: employee });
    } catch (err) { next(err); }
  };

  update = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const employee = await prisma.employee.update({ where: { id: req.params.id }, data: req.body });
      res.json({ success: true, data: employee });
    } catch (err) { next(err); }
  };
}
