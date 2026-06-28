import { Request, Response, NextFunction } from 'express';
import { prisma } from '../lib/prisma';
import { AppError } from '../lib/AppError';

export class SprintController {
  list = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { projectId } = req.query as { projectId?: string };
      const sprints = await prisma.sprint.findMany({
        where: { ...(projectId && { projectId }) },
        orderBy: { startDate: 'asc' },
        include: { _count: { select: { tasks: true } } },
      });
      res.json({ success: true, data: sprints });
    } catch (err) {
      next(err);
    }
  };

  create = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const sprint = await prisma.sprint.create({ data: req.body });
      res.status(201).json({ success: true, data: sprint });
    } catch (err) {
      next(err);
    }
  };

  getById = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const sprint = await prisma.sprint.findUnique({
        where: { id: req.params.id },
        include: { tasks: { include: { assignees: { select: { id: true, name: true, avatar: true } } } } },
      });
      if (!sprint) return next(new AppError('Sprint not found', 404));
      res.json({ success: true, data: sprint });
    } catch (err) {
      next(err);
    }
  };

  update = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const sprint = await prisma.sprint.update({ where: { id: req.params.id }, data: req.body });
      res.json({ success: true, data: sprint });
    } catch (err) {
      next(err);
    }
  };

  remove = async (req: Request, res: Response, next: NextFunction) => {
    try {
      await prisma.sprint.delete({ where: { id: req.params.id } });
      res.json({ success: true, message: 'Sprint deleted' });
    } catch (err) {
      next(err);
    }
  };

  start = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const sprint = await prisma.sprint.update({ where: { id: req.params.id }, data: { status: 'active' } });
      res.json({ success: true, data: sprint });
    } catch (err) {
      next(err);
    }
  };

  complete = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const sprint = await prisma.sprint.update({ where: { id: req.params.id }, data: { status: 'completed' } });
      res.json({ success: true, data: sprint });
    } catch (err) {
      next(err);
    }
  };
}
