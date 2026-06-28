import type { ID, Timestamps, Status } from './common';

export type UserRole = 'super_admin' | 'admin' | 'manager' | 'member' | 'guest';

export type User = {
  id: ID;
  name: string;
  email: string;
  avatar?: string;
  role: UserRole;
  organizationId: ID;
  departmentId?: ID;
  teamId?: ID;
  isActive: boolean;
  lastSeenAt?: string;
} & Timestamps;

export type UserProfile = User & {
  phone?: string;
  jobTitle?: string;
  bio?: string;
  timezone: string;
  language: string;
  notificationPreferences: NotificationPreferences;
};

export type NotificationPreferences = {
  email: boolean;
  push: boolean;
  inApp: boolean;
  taskAssigned: boolean;
  taskDue: boolean;
  mentions: boolean;
  projectUpdates: boolean;
};

export type UpdateProfileRequest = Partial<
  Pick<UserProfile, 'name' | 'phone' | 'jobTitle' | 'bio' | 'timezone' | 'language' | 'avatar' | 'notificationPreferences'>
>;
