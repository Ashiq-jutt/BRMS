import type { ID, Timestamps, Priority } from './common';

export type LeadStatus = 'new' | 'contacted' | 'qualified' | 'proposal' | 'negotiation' | 'won' | 'lost';
export type DealStage = 'prospecting' | 'qualification' | 'proposal' | 'negotiation' | 'closed_won' | 'closed_lost';

export type Lead = {
  id: ID;
  organizationId: ID;
  name: string;
  email?: string;
  phone?: string;
  company?: string;
  source?: string;
  status: LeadStatus;
  priority: Priority;
  ownerId: ID;
  value?: number;
  currency: string;
  notes?: string;
  tags: string[];
} & Timestamps;

export type Contact = {
  id: ID;
  organizationId: ID;
  firstName: string;
  lastName: string;
  email?: string;
  phone?: string;
  jobTitle?: string;
  companyId?: ID;
  avatar?: string;
  tags: string[];
  customFields: Record<string, unknown>;
} & Timestamps;

export type Company = {
  id: ID;
  organizationId: ID;
  name: string;
  website?: string;
  industry?: string;
  size?: string;
  revenue?: number;
  currency: string;
  ownerId: ID;
  tags: string[];
} & Timestamps;

export type Deal = {
  id: ID;
  organizationId: ID;
  title: string;
  contactId?: ID;
  companyId?: ID;
  stage: DealStage;
  value: number;
  currency: string;
  ownerId: ID;
  probability?: number;
  closeDate?: string;
  notes?: string;
} & Timestamps;
