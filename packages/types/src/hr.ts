import type { ID, Timestamps } from './common';

export type EmploymentType = 'full_time' | 'part_time' | 'contract' | 'intern' | 'freelance';
export type LeaveType = 'annual' | 'sick' | 'maternity' | 'paternity' | 'unpaid' | 'other';
export type LeaveStatus = 'pending' | 'approved' | 'rejected' | 'cancelled';

export type Employee = {
  id: ID;
  userId: ID;
  organizationId: ID;
  employeeCode: string;
  departmentId?: ID;
  teamId?: ID;
  managerId?: ID;
  jobTitle: string;
  employmentType: EmploymentType;
  startDate: string;
  endDate?: string;
  salary?: number;
  currency: string;
  isActive: boolean;
} & Timestamps;

export type LeaveRequest = {
  id: ID;
  employeeId: ID;
  organizationId: ID;
  type: LeaveType;
  status: LeaveStatus;
  startDate: string;
  endDate: string;
  days: number;
  reason?: string;
  approverId?: ID;
  approvedAt?: string;
  rejectionReason?: string;
} & Timestamps;

export type AttendanceRecord = {
  id: ID;
  employeeId: ID;
  date: string;
  checkIn?: string;
  checkOut?: string;
  status: 'present' | 'absent' | 'late' | 'half_day' | 'on_leave';
  notes?: string;
} & Timestamps;
