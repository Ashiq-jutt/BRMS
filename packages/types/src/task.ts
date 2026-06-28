import type { ID, Timestamps, Priority } from './common';

export type TaskStatus = 'todo' | 'in_progress' | 'in_review' | 'done' | 'cancelled';

export type Task = {
  id: ID;
  title: string;
  description?: string;
  projectId: ID;
  sprintId?: ID;
  milestoneId?: ID;
  parentId?: ID;
  assigneeIds: ID[];
  reporterId: ID;
  status: TaskStatus;
  priority: Priority;
  dueDate?: string;
  startDate?: string;
  estimatedHours?: number;
  loggedHours?: number;
  labels: string[];
  attachments: Attachment[];
  dependencyIds: ID[];
  position: number;
  columnId?: ID;
} & Timestamps;

export type Subtask = {
  id: ID;
  taskId: ID;
  title: string;
  isCompleted: boolean;
  assigneeId?: ID;
  dueDate?: string;
} & Timestamps;

export type Comment = {
  id: ID;
  taskId: ID;
  authorId: ID;
  content: string;
  mentions: ID[];
  attachments: Attachment[];
} & Timestamps;

export type Attachment = {
  id: ID;
  name: string;
  url: string;
  size: number;
  mimeType: string;
  uploadedById: ID;
  uploadedAt: string;
};

export type TimeEntry = {
  id: ID;
  taskId: ID;
  userId: ID;
  startedAt: string;
  endedAt?: string;
  duration?: number;
  description?: string;
} & Timestamps;
