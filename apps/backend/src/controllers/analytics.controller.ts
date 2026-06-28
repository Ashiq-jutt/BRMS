import { Request, Response, NextFunction } from 'express';
import { prisma } from '../lib/prisma';

export class AnalyticsController {
  overview = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { organizationId } = req.user!;
      const [projects, tasks, members, openTasks] = await Promise.all([
        prisma.project.count({ where: { organizationId, status: 'active' } }),
        prisma.task.count({ where: { project: { organizationId } } }),
        prisma.user.count({ where: { organizationId, isActive: true } }),
        prisma.task.count({ where: { project: { organizationId }, status: { notIn: ['done', 'cancelled'] } } }),
      ]);
      res.json({ success: true, data: { activeProjects: projects, totalTasks: tasks, activeMembers: members, openTasks } });
    } catch (err) {
      next(err);
    }
  };

  teamPerformance = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { organizationId } = req.user!;
      const users = await prisma.user.findMany({
        where: { organizationId, isActive: true },
        select: {
          id: true,
          name: true,
          avatar: true,
          _count: { select: { assignedTasks: true } },
        },
      });
      res.json({ success: true, data: users });
    } catch (err) {
      next(err);
    }
  };

  projectHealth = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { organizationId } = req.user!;
      const projects = await prisma.project.findMany({
        where: { organizationId, status: 'active' },
        select: {
          id: true,
          name: true,
          status: true,
          priority: true,
          dueDate: true,
          _count: { select: { tasks: true } },
        },
      });
      res.json({ success: true, data: projects });
    } catch (err) {
      next(err);
    }
  };

  revenue = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { organizationId } = req.user!;
      const invoices = await prisma.invoice.groupBy({
        by: ['status'],
        where: { organizationId },
        _sum: { total: true },
        _count: true,
      });
      res.json({ success: true, data: invoices });
    } catch (err) {
      next(err);
    }
  };

  resourceUtilization = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { organizationId } = req.user!;
      const entries = await prisma.timeEntry.groupBy({
        by: ['userId'],
        where: { user: { organizationId } },
        _sum: { duration: true },
      });
      res.json({ success: true, data: entries });
    } catch (err) {
      next(err);
    }
  };
}
