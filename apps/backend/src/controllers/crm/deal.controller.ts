import { Request, Response, NextFunction } from 'express';
import { prisma } from '../../lib/prisma';
import { AppError } from '../../lib/AppError';

export class DealController {
  list = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { stage } = req.query as { stage?: string };
      const deals = await prisma.deal.findMany({
        where: { organizationId: req.user!.organizationId, ...(stage && { stage }) },
        include: { contact: { select: { id: true, firstName: true, lastName: true } } },
        orderBy: { updatedAt: 'desc' },
      });
      res.json({ success: true, data: deals });
    } catch (err) { next(err); }
  };

  create = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const deal = await prisma.deal.create({ data: { ...req.body, organizationId: req.user!.organizationId, ownerId: req.user!.userId } });
      res.status(201).json({ success: true, data: deal });
    } catch (err) { next(err); }
  };

  getById = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const deal = await prisma.deal.findFirst({ where: { id: req.params.id, organizationId: req.user!.organizationId } });
      if (!deal) return next(new AppError('Deal not found', 404));
      res.json({ success: true, data: deal });
    } catch (err) { next(err); }
  };

  update = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const deal = await prisma.deal.update({ where: { id: req.params.id }, data: req.body });
      res.json({ success: true, data: deal });
    } catch (err) { next(err); }
  };

  remove = async (req: Request, res: Response, next: NextFunction) => {
    try {
      await prisma.deal.delete({ where: { id: req.params.id } });
      res.json({ success: true, message: 'Deal deleted' });
    } catch (err) { next(err); }
  };

  updateStage = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const deal = await prisma.deal.update({ where: { id: req.params.id }, data: { stage: req.body.stage } });
      res.json({ success: true, data: deal });
    } catch (err) { next(err); }
  };
}
