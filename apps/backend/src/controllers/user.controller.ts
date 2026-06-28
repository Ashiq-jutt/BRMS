import { Request, Response, NextFunction } from 'express';
import { prisma } from '../lib/prisma';
import { AppError } from '../lib/AppError';

export class UserController {
  list = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { organizationId } = req.user!;
      const { page = '1', limit = '20', search } = req.query as Record<string, string>;

      const skip = (Number(page) - 1) * Number(limit);
      const where = {
        organizationId,
        ...(search && { name: { contains: search, mode: 'insensitive' as const } }),
      };

      const [users, total] = await Promise.all([
        prisma.user.findMany({ where, skip, take: Number(limit), orderBy: { name: 'asc' } }),
        prisma.user.count({ where }),
      ]);

      res.json({
        success: true,
        data: users.map(omitSensitive),
        total,
        page: Number(page),
        limit: Number(limit),
        totalPages: Math.ceil(total / Number(limit)),
      });
    } catch (err) {
      next(err);
    }
  };

  getById = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const user = await prisma.user.findFirst({
        where: { id: req.params.id, organizationId: req.user!.organizationId },
      });
      if (!user) return next(new AppError('User not found', 404));
      res.json({ success: true, data: omitSensitive(user) });
    } catch (err) {
      next(err);
    }
  };

  update = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params;
      const allowed = ['name', 'phone', 'jobTitle', 'bio', 'timezone', 'language', 'avatar'];
      const data = Object.fromEntries(
        Object.entries(req.body).filter(([k]) => allowed.includes(k)),
      );

      const user = await prisma.user.update({ where: { id }, data });
      res.json({ success: true, data: omitSensitive(user) });
    } catch (err) {
      next(err);
    }
  };

  remove = async (req: Request, res: Response, next: NextFunction) => {
    try {
      await prisma.user.update({
        where: { id: req.params.id },
        data: { isActive: false },
      });
      res.json({ success: true, message: 'User deactivated' });
    } catch (err) {
      next(err);
    }
  };

  uploadAvatar = async (_req: Request, res: Response, next: NextFunction) => {
    try {
      res.json({ success: true, message: 'Avatar upload endpoint — wire to storage provider' });
    } catch (err) {
      next(err);
    }
  };
}

function omitSensitive(u: { passwordHash?: string; refreshToken?: string | null; [key: string]: unknown }) {
  const { passwordHash: _ph, refreshToken: _rt, ...safe } = u;
  return safe;
}
