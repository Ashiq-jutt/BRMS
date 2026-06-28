import { Request, Response, NextFunction } from 'express';
import bcrypt from 'bcryptjs';
import { prisma } from '../lib/prisma';
import { signAccessToken, signRefreshToken, verifyRefreshToken } from '../lib/jwt';
import { AppError } from '../lib/AppError';

export class AuthController {
  register = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { name, email, password, organizationName } = req.body;

      const existing = await prisma.user.findUnique({ where: { email } });
      if (existing) return next(new AppError('Email already in use', 409));

      const slug = (organizationName || name)
        .toLowerCase()
        .replace(/[^a-z0-9]/g, '-')
        .replace(/-+/g, '-');

      const org = await prisma.organization.create({
        data: { name: organizationName || `${name}'s Workspace`, slug: `${slug}-${Date.now()}` },
      });

      const passwordHash = await bcrypt.hash(password, 12);
      const user = await prisma.user.create({
        data: { name, email, passwordHash, organizationId: org.id, role: 'admin' },
      });

      const payload = { userId: user.id, organizationId: org.id, role: user.role };
      const accessToken = signAccessToken(payload);
      const refreshToken = signRefreshToken(payload);

      await prisma.user.update({ where: { id: user.id }, data: { refreshToken } });

      res.status(201).json({
        success: true,
        data: {
          user: sanitizeUser(user),
          tokens: { accessToken, refreshToken },
        },
      });
    } catch (err) {
      next(err);
    }
  };

  login = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { email, password } = req.body;

      const user = await prisma.user.findUnique({ where: { email } });
      if (!user) return next(new AppError('Invalid credentials', 401));

      const valid = await bcrypt.compare(password, user.passwordHash);
      if (!valid) return next(new AppError('Invalid credentials', 401));

      if (!user.isActive) return next(new AppError('Account deactivated', 403));

      const payload = { userId: user.id, organizationId: user.organizationId, role: user.role };
      const accessToken = signAccessToken(payload);
      const refreshToken = signRefreshToken(payload);

      await prisma.user.update({
        where: { id: user.id },
        data: { refreshToken, lastSeenAt: new Date() },
      });

      res.json({
        success: true,
        data: { user: sanitizeUser(user), tokens: { accessToken, refreshToken } },
      });
    } catch (err) {
      next(err);
    }
  };

  refresh = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { refreshToken } = req.body;
      const payload = verifyRefreshToken(refreshToken);

      const user = await prisma.user.findUnique({ where: { id: payload.userId } });
      if (!user || user.refreshToken !== refreshToken) {
        return next(new AppError('Invalid refresh token', 401));
      }

      const newPayload = { userId: user.id, organizationId: user.organizationId, role: user.role };
      const accessToken = signAccessToken(newPayload);
      const newRefreshToken = signRefreshToken(newPayload);

      await prisma.user.update({ where: { id: user.id }, data: { refreshToken: newRefreshToken } });

      res.json({ success: true, data: { accessToken, refreshToken: newRefreshToken } });
    } catch {
      next(new AppError('Invalid refresh token', 401));
    }
  };

  logout = async (req: Request, res: Response, next: NextFunction) => {
    try {
      await prisma.user.update({
        where: { id: req.user!.userId },
        data: { refreshToken: null },
      });
      res.json({ success: true, message: 'Logged out' });
    } catch (err) {
      next(err);
    }
  };

  me = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const user = await prisma.user.findUnique({ where: { id: req.user!.userId } });
      if (!user) return next(new AppError('User not found', 404));
      res.json({ success: true, data: sanitizeUser(user) });
    } catch (err) {
      next(err);
    }
  };
}

function sanitizeUser(user: { passwordHash?: string; refreshToken?: string | null; [key: string]: unknown }) {
  const { passwordHash: _ph, refreshToken: _rt, ...safe } = user;
  return safe;
}
