import { Request, Response, NextFunction } from 'express';
import { prisma } from '../../lib/prisma';
import { AppError } from '../../lib/AppError';

export class ExpenseController {
  list = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const expenses = await prisma.expense.findMany({
        where: { organizationId: req.user!.organizationId },
        orderBy: { date: 'desc' },
      });
      res.json({ success: true, data: expenses });
    } catch (err) { next(err); }
  };

  create = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const expense = await prisma.expense.create({
        data: { ...req.body, organizationId: req.user!.organizationId, submittedById: req.user!.userId },
      });
      res.status(201).json({ success: true, data: expense });
    } catch (err) { next(err); }
  };

  getById = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const expense = await prisma.expense.findFirst({ where: { id: req.params.id, organizationId: req.user!.organizationId } });
      if (!expense) return next(new AppError('Expense not found', 404));
      res.json({ success: true, data: expense });
    } catch (err) { next(err); }
  };

  approve = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const expense = await prisma.expense.update({
        where: { id: req.params.id },
        data: { status: 'approved', approvedById: req.user!.userId },
      });
      res.json({ success: true, data: expense });
    } catch (err) { next(err); }
  };

  reject = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const expense = await prisma.expense.update({ where: { id: req.params.id }, data: { status: 'rejected' } });
      res.json({ success: true, data: expense });
    } catch (err) { next(err); }
  };
}
