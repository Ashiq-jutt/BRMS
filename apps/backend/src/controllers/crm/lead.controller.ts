import { Request, Response, NextFunction } from 'express';
import { prisma } from '../../lib/prisma';
import { AppError } from '../../lib/AppError';

export class LeadController {
  list = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { organizationId } = req.user!;
      const leads = await prisma.lead.findMany({ where: { organizationId }, orderBy: { createdAt: 'desc' } });
      res.json({ success: true, data: leads });
    } catch (err) { next(err); }
  };

  create = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const lead = await prisma.lead.create({ data: { ...req.body, organizationId: req.user!.organizationId, ownerId: req.user!.userId } });
      res.status(201).json({ success: true, data: lead });
    } catch (err) { next(err); }
  };

  getById = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const lead = await prisma.lead.findFirst({ where: { id: req.params.id, organizationId: req.user!.organizationId } });
      if (!lead) return next(new AppError('Lead not found', 404));
      res.json({ success: true, data: lead });
    } catch (err) { next(err); }
  };

  update = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const lead = await prisma.lead.update({ where: { id: req.params.id }, data: req.body });
      res.json({ success: true, data: lead });
    } catch (err) { next(err); }
  };

  remove = async (req: Request, res: Response, next: NextFunction) => {
    try {
      await prisma.lead.delete({ where: { id: req.params.id } });
      res.json({ success: true, message: 'Lead deleted' });
    } catch (err) { next(err); }
  };
}
