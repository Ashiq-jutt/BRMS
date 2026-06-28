import type { ID, Timestamps } from './common';

export type InvoiceStatus = 'draft' | 'sent' | 'viewed' | 'paid' | 'overdue' | 'cancelled';
export type ExpenseCategory = 'travel' | 'software' | 'equipment' | 'meals' | 'utilities' | 'marketing' | 'other';

export type Invoice = {
  id: ID;
  organizationId: ID;
  invoiceNumber: string;
  clientId: ID;
  projectId?: ID;
  status: InvoiceStatus;
  issueDate: string;
  dueDate: string;
  lineItems: InvoiceLineItem[];
  subtotal: number;
  taxRate: number;
  taxAmount: number;
  total: number;
  currency: string;
  notes?: string;
  paidAt?: string;
} & Timestamps;

export type InvoiceLineItem = {
  id: ID;
  description: string;
  quantity: number;
  unitPrice: number;
  total: number;
};

export type Expense = {
  id: ID;
  organizationId: ID;
  submittedById: ID;
  projectId?: ID;
  category: ExpenseCategory;
  description: string;
  amount: number;
  currency: string;
  date: string;
  receiptUrl?: string;
  status: 'pending' | 'approved' | 'rejected' | 'reimbursed';
  approvedById?: ID;
} & Timestamps;

export type Budget = {
  id: ID;
  organizationId: ID;
  projectId?: ID;
  name: string;
  totalAmount: number;
  spentAmount: number;
  currency: string;
  period: 'monthly' | 'quarterly' | 'annual' | 'project';
  startDate: string;
  endDate?: string;
} & Timestamps;
