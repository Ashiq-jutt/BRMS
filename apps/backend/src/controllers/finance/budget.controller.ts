import { Request, Response, NextFunction } from 'express';
import { prisma } from '../../lib/prisma';
import { AppError } from '../../lib/AppError';

export class BudgetController {
  list = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const budgets = await prisma.budget.findMany({ where: { organizationId: req.user!.organizationId }, orderBy: { createdAt: 'desc' } });
      res.json({ success: true, data: budgets });
    } catch (err) { next(err); }
  };

  create = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const budget = await prisma.budget.create({ data: { ...req.body, organizationId: req.user!.organizationId } });
      res.status(201).json({ success: true, data: budget });
    } catch (err) { next(err); }
  };

  getById = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const budget = await prisma.budget.findFirst({ where: { id: req.params.id, organizationId: req.user!.organizationId } });
      if (!budget) return next(new AppError('Budget not found', 404));
      res.json({ success: true, data: budget });
    } catch (err) { next(err); }
  };

  update = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const budget = await prisma.budget.update({ where: { id: req.params.id }, data: req.body });
      res.json({ success: true, data: budget });
    } catch (err) { next(err); }
  };
}
