import { Request, Response, NextFunction } from 'express';
import { prisma } from '../../lib/prisma';

export class AttendanceController {
  list = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { employeeId, from, to } = req.query as Record<string, string>;
      const records = await prisma.attendance.findMany({
        where: {
          ...(employeeId && { employeeId }),
          ...(from && to && { date: { gte: new Date(from), lte: new Date(to) } }),
          employee: { organizationId: req.user!.organizationId },
        },
        orderBy: { date: 'desc' },
      });
      res.json({ success: true, data: records });
    } catch (err) { next(err); }
  };

  checkIn = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const record = await prisma.attendance.upsert({
        where: { employeeId_date: { employeeId: req.body.employeeId, date: today } },
        update: { checkIn: new Date(), status: 'present' },
        create: { employeeId: req.body.employeeId, date: today, checkIn: new Date(), status: 'present' },
      });
      res.json({ success: true, data: record });
    } catch (err) { next(err); }
  };

  checkOut = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const record = await prisma.attendance.update({
        where: { employeeId_date: { employeeId: req.body.employeeId, date: today } },
        data: { checkOut: new Date() },
      });
      res.json({ success: true, data: record });
    } catch (err) { next(err); }
  };
}
