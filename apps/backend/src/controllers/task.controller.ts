import { Request, Response, NextFunction } from 'express';
import { prisma } from '../lib/prisma';
import { AppError } from '../lib/AppError';
import { getIO } from '../socket';

export class TaskController {
  list = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { projectId, sprintId, assigneeId, status, page = '1', limit = '50' } = req.query as Record<string, string>;
      const skip = (Number(page) - 1) * Number(limit);

      const where = {
        ...(projectId && { projectId }),
        ...(sprintId && { sprintId }),
        ...(status && { status }),
        ...(assigneeId && { assignees: { some: { id: assigneeId } } }),
      };

      const [tasks, total] = await Promise.all([
        prisma.task.findMany({
          where,
          skip,
          take: Number(limit),
          orderBy: [{ position: 'asc' }, { createdAt: 'desc' }],
          include: { assignees: { select: { id: true, name: true, avatar: true } }, subtasks: true },
        }),
        prisma.task.count({ where }),
      ]);

      res.json({ success: true, data: tasks, total, page: Number(page), totalPages: Math.ceil(total / Number(limit)) });
    } catch (err) {
      next(err);
    }
  };

  create = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const task = await prisma.task.create({
        data: { ...req.body, reporterId: req.user!.userId },
        include: { assignees: { select: { id: true, name: true, avatar: true } } },
      });

      getIO().to(`project:${task.projectId}`).emit('task:created', task);

      res.status(201).json({ success: true, data: task });
    } catch (err) {
      next(err);
    }
  };

  getById = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const task = await prisma.task.findUnique({
        where: { id: req.params.id },
        include: {
          assignees: { select: { id: true, name: true, avatar: true } },
          subtasks: true,
          comments: { include: { author: { select: { id: true, name: true, avatar: true } } }, orderBy: { createdAt: 'asc' } },
          attachments: true,
          timeEntries: true,
        },
      });
      if (!task) return next(new AppError('Task not found', 404));
      res.json({ success: true, data: task });
    } catch (err) {
      next(err);
    }
  };

  update = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const task = await prisma.task.update({
        where: { id: req.params.id },
        data: req.body,
        include: { assignees: { select: { id: true, name: true, avatar: true } } },
      });

      getIO().to(`project:${task.projectId}`).emit('task:updated', task);

      res.json({ success: true, data: task });
    } catch (err) {
      next(err);
    }
  };

  remove = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const task = await prisma.task.update({ where: { id: req.params.id }, data: { status: 'cancelled' } });
      getIO().to(`project:${task.projectId}`).emit('task:deleted', { id: req.params.id });
      res.json({ success: true, message: 'Task cancelled' });
    } catch (err) {
      next(err);
    }
  };

  addAssignee = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const task = await prisma.task.update({
        where: { id: req.params.id },
        data: { assignees: { connect: { id: req.body.userId } } },
      });
      res.json({ success: true, data: task });
    } catch (err) {
      next(err);
    }
  };

  removeAssignee = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const task = await prisma.task.update({
        where: { id: req.params.id },
        data: { assignees: { disconnect: { id: req.params.userId } } },
      });
      res.json({ success: true, data: task });
    } catch (err) {
      next(err);
    }
  };

  listComments = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const comments = await prisma.comment.findMany({
        where: { taskId: req.params.id },
        include: { author: { select: { id: true, name: true, avatar: true } } },
        orderBy: { createdAt: 'asc' },
      });
      res.json({ success: true, data: comments });
    } catch (err) {
      next(err);
    }
  };

  addComment = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const comment = await prisma.comment.create({
        data: { taskId: req.params.id, authorId: req.user!.userId, content: req.body.content, mentions: req.body.mentions || [] },
        include: { author: { select: { id: true, name: true, avatar: true } } },
      });

      const task = await prisma.task.findUnique({ where: { id: req.params.id }, select: { projectId: true } });
      if (task) getIO().to(`project:${task.projectId}`).emit('comment:created', comment);

      res.status(201).json({ success: true, data: comment });
    } catch (err) {
      next(err);
    }
  };

  logTime = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const entry = await prisma.timeEntry.create({
        data: { taskId: req.params.id, userId: req.user!.userId, ...req.body },
      });
      res.status(201).json({ success: true, data: entry });
    } catch (err) {
      next(err);
    }
  };

  listTimeEntries = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const entries = await prisma.timeEntry.findMany({ where: { taskId: req.params.id }, orderBy: { startedAt: 'desc' } });
      res.json({ success: true, data: entries });
    } catch (err) {
      next(err);
    }
  };

  addSubtask = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const subtask = await prisma.subtask.create({ data: { taskId: req.params.id, ...req.body } });
      res.status(201).json({ success: true, data: subtask });
    } catch (err) {
      next(err);
    }
  };

  updatePosition = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const task = await prisma.task.update({
        where: { id: req.params.id },
        data: { position: req.body.position, columnId: req.body.columnId, status: req.body.status },
      });
      getIO().to(`project:${task.projectId}`).emit('task:moved', { id: task.id, position: task.position, status: task.status });
      res.json({ success: true, data: task });
    } catch (err) {
      next(err);
    }
  };
}
