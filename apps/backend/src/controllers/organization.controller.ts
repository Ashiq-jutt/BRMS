import { Request, Response, NextFunction } from 'express';
import { prisma } from '../lib/prisma';
import { AppError } from '../lib/AppError';

export class OrganizationController {
  getById = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const org = await prisma.organization.findUnique({ where: { id: req.params.id } });
      if (!org) return next(new AppError('Organization not found', 404));
      res.json({ success: true, data: org });
    } catch (err) {
      next(err);
    }
  };

  update = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const org = await prisma.organization.update({ where: { id: req.params.id }, data: req.body });
      res.json({ success: true, data: org });
    } catch (err) {
      next(err);
    }
  };

  listDepartments = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const departments = await prisma.department.findMany({ where: { organizationId: req.params.id } });
      res.json({ success: true, data: departments });
    } catch (err) {
      next(err);
    }
  };

  createDepartment = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const dept = await prisma.department.create({ data: { ...req.body, organizationId: req.params.id } });
      res.status(201).json({ success: true, data: dept });
    } catch (err) {
      next(err);
    }
  };

  listTeams = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const teams = await prisma.team.findMany({
        where: { organizationId: req.params.id },
        include: { members: { select: { id: true, name: true, avatar: true } } },
      });
      res.json({ success: true, data: teams });
    } catch (err) {
      next(err);
    }
  };

  createTeam = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const team = await prisma.team.create({ data: { ...req.body, organizationId: req.params.id } });
      res.status(201).json({ success: true, data: team });
    } catch (err) {
      next(err);
    }
  };

  listMembers = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const users = await prisma.user.findMany({
        where: { organizationId: req.params.id, isActive: true },
        select: { id: true, name: true, email: true, avatar: true, role: true, jobTitle: true },
      });
      res.json({ success: true, data: users });
    } catch (err) {
      next(err);
    }
  };

  inviteMember = async (_req: Request, res: Response, next: NextFunction) => {
    try {
      res.json({ success: true, message: 'Invitation sent — wire to email service' });
    } catch (err) {
      next(err);
    }
  };
}
