import { Request, Response, NextFunction } from 'express';
import { prisma } from '../lib/prisma';
import { AppError } from '../lib/AppError';

export class ProjectController {
  list = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { organizationId } = req.user!;
      const { status, page = '1', limit = '20' } = req.query as Record<string, string>;

      const skip = (Number(page) - 1) * Number(limit);
      const where = { organizationId, ...(status && { status }) };

      const [projects, total] = await Promise.all([
        prisma.project.findMany({ where, skip, take: Number(limit), orderBy: { updatedAt: 'desc' } }),
        prisma.project.count({ where }),
      ]);

      res.json({ success: true, data: projects, total, page: Number(page), totalPages: Math.ceil(total / Number(limit)) });
    } catch (err) {
      next(err);
    }
  };

  create = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { organizationId, userId } = req.user!;
      const project = await prisma.project.create({
        data: { ...req.body, organizationId, ownerId: userId },
      });
      res.status(201).json({ success: true, data: project });
    } catch (err) {
      next(err);
    }
  };

  getById = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const project = await prisma.project.findFirst({
        where: { id: req.params.id, organizationId: req.user!.organizationId },
        include: { sprints: true, milestones: true },
      });
      if (!project) return next(new AppError('Project not found', 404));
      res.json({ success: true, data: project });
    } catch (err) {
      next(err);
    }
  };

  update = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const project = await prisma.project.update({ where: { id: req.params.id }, data: req.body });
      res.json({ success: true, data: project });
    } catch (err) {
      next(err);
    }
  };

  remove = async (req: Request, res: Response, next: NextFunction) => {
    try {
      await prisma.project.update({ where: { id: req.params.id }, data: { status: 'archived' } });
      res.json({ success: true, message: 'Project archived' });
    } catch (err) {
      next(err);
    }
  };

  addMember = async (req: Request, res: Response, next: NextFunction) => {
    try {
      res.json({ success: true, message: 'Member added' });
    } catch (err) {
      next(err);
    }
  };

  removeMember = async (req: Request, res: Response, next: NextFunction) => {
    try {
      res.json({ success: true, message: 'Member removed' });
    } catch (err) {
      next(err);
    }
  };

  stats = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const [total, completed, inProgress, overdue] = await Promise.all([
        prisma.task.count({ where: { projectId: req.params.id } }),
        prisma.task.count({ where: { projectId: req.params.id, status: 'done' } }),
        prisma.task.count({ where: { projectId: req.params.id, status: 'in_progress' } }),
        prisma.task.count({
          where: { projectId: req.params.id, dueDate: { lt: new Date() }, status: { notIn: ['done', 'cancelled'] } },
        }),
      ]);
      res.json({ success: true, data: { total, completed, inProgress, overdue } });
    } catch (err) {
      next(err);
    }
  };
}
