import type { ID, Timestamps, Status } from './common';

export type Organization = {
  id: ID;
  name: string;
  slug: string;
  logo?: string;
  website?: string;
  industry?: string;
  size?: string;
  plan: SubscriptionPlan;
  status: Status;
  customDomain?: string;
  primaryColor?: string;
} & Timestamps;

export type SubscriptionPlan = 'free' | 'starter' | 'pro' | 'enterprise';

export type Department = {
  id: ID;
  name: string;
  organizationId: ID;
  managerId?: ID;
  parentId?: ID;
} & Timestamps;

export type Team = {
  id: ID;
  name: string;
  organizationId: ID;
  departmentId?: ID;
  leadId?: ID;
  memberIds: ID[];
  color?: string;
} & Timestamps;
