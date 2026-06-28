import { Request, Response, NextFunction } from 'express';
import { prisma } from '../../lib/prisma';

export class LeaveController {
  list = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const leaves = await prisma.leaveRequest.findMany({
        where: { organizationId: req.user!.organizationId },
        include: { employee: { include: { user: { select: { name: true, avatar: true } } } } },
        orderBy: { createdAt: 'desc' },
      });
      res.json({ success: true, data: leaves });
    } catch (err) { next(err); }
  };

  create = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const leave = await prisma.leaveRequest.create({ data: { ...req.body, organizationId: req.user!.organizationId } });
      res.status(201).json({ success: true, data: leave });
    } catch (err) { next(err); }
  };

  approve = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const leave = await prisma.leaveRequest.update({
        where: { id: req.params.id },
        data: { status: 'approved', approverId: req.user!.userId, approvedAt: new Date() },
      });
      res.json({ success: true, data: leave });
    } catch (err) { next(err); }
  };

  reject = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const leave = await prisma.leaveRequest.update({
        where: { id: req.params.id },
        data: { status: 'rejected', approverId: req.user!.userId, rejectionReason: req.body.reason },
      });
      res.json({ success: true, data: leave });
    } catch (err) { next(err); }
  };
}
