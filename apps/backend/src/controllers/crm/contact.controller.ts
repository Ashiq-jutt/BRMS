import { Request, Response, NextFunction } from 'express';
import { prisma } from '../../lib/prisma';
import { AppError } from '../../lib/AppError';

export class ContactController {
  list = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const contacts = await prisma.contact.findMany({ where: { organizationId: req.user!.organizationId }, orderBy: { firstName: 'asc' } });
      res.json({ success: true, data: contacts });
    } catch (err) { next(err); }
  };

  create = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const contact = await prisma.contact.create({ data: { ...req.body, organizationId: req.user!.organizationId } });
      res.status(201).json({ success: true, data: contact });
    } catch (err) { next(err); }
  };

  getById = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const contact = await prisma.contact.findFirst({ where: { id: req.params.id, organizationId: req.user!.organizationId }, include: { deals: true } });
      if (!contact) return next(new AppError('Contact not found', 404));
      res.json({ success: true, data: contact });
    } catch (err) { next(err); }
  };

  update = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const contact = await prisma.contact.update({ where: { id: req.params.id }, data: req.body });
      res.json({ success: true, data: contact });
    } catch (err) { next(err); }
  };

  remove = async (req: Request, res: Response, next: NextFunction) => {
    try {
      await prisma.contact.delete({ where: { id: req.params.id } });
      res.json({ success: true, message: 'Contact deleted' });
    } catch (err) { next(err); }
  };
}
