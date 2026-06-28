import type { ID, Timestamps, Priority, Status } from './common';

export type ProjectStatus = 'planning' | 'active' | 'on_hold' | 'completed' | 'cancelled';
export type ProjectView = 'list' | 'kanban' | 'gantt' | 'calendar' | 'timeline' | 'workload';

export type Project = {
  id: ID;
  name: string;
  description?: string;
  organizationId: ID;
  workspaceId?: ID;
  ownerId: ID;
  memberIds: ID[];
  status: ProjectStatus;
  priority: Priority;
  startDate?: string;
  dueDate?: string;
  color?: string;
  icon?: string;
  isPrivate: boolean;
  defaultView: ProjectView;
  tags: string[];
} & Timestamps;

export type Sprint = {
  id: ID;
  projectId: ID;
  name: string;
  goal?: string;
  startDate: string;
  endDate: string;
  status: 'planning' | 'active' | 'completed';
} & Timestamps;

export type Milestone = {
  id: ID;
  projectId: ID;
  name: string;
  description?: string;
  dueDate: string;
  status: 'pending' | 'completed';
  taskIds: ID[];
} & Timestamps;
