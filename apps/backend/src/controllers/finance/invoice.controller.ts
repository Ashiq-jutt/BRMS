import { Request, Response, NextFunction } from 'express';
import { prisma } from '../../lib/prisma';
import { AppError } from '../../lib/AppError';

export class InvoiceController {
  list = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { status } = req.query as { status?: string };
      const invoices = await prisma.invoice.findMany({
        where: { organizationId: req.user!.organizationId, ...(status && { status }) },
        include: { lineItems: true },
        orderBy: { createdAt: 'desc' },
      });
      res.json({ success: true, data: invoices });
    } catch (err) { next(err); }
  };

  create = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { lineItems, ...invoiceData } = req.body;
      const invoice = await prisma.invoice.create({
        data: { ...invoiceData, organizationId: req.user!.organizationId, lineItems: { create: lineItems } },
        include: { lineItems: true },
      });
      res.status(201).json({ success: true, data: invoice });
    } catch (err) { next(err); }
  };

  getById = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const invoice = await prisma.invoice.findFirst({
        where: { id: req.params.id, organizationId: req.user!.organizationId },
        include: { lineItems: true },
      });
      if (!invoice) return next(new AppError('Invoice not found', 404));
      res.json({ success: true, data: invoice });
    } catch (err) { next(err); }
  };

  update = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const invoice = await prisma.invoice.update({ where: { id: req.params.id }, data: req.body });
      res.json({ success: true, data: invoice });
    } catch (err) { next(err); }
  };

  send = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const invoice = await prisma.invoice.update({ where: { id: req.params.id }, data: { status: 'sent' } });
      res.json({ success: true, data: invoice, message: 'Invoice marked as sent — wire to email service' });
    } catch (err) { next(err); }
  };

  markPaid = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const invoice = await prisma.invoice.update({ where: { id: req.params.id }, data: { status: 'paid', paidAt: new Date() } });
      res.json({ success: true, data: invoice });
    } catch (err) { next(err); }
  };
}
