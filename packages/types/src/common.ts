export type ID = string;

export type Timestamps = {
  createdAt: string;
  updatedAt: string;
};

export type PaginatedResponse<T> = {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
};

export type ApiResponse<T> = {
  success: boolean;
  data: T;
  message?: string;
};

export type ApiError = {
  success: false;
  message: string;
  errors?: Record<string, string[]>;
};

export type SortOrder = 'asc' | 'desc';

export type Priority = 'low' | 'medium' | 'high' | 'urgent';

export type Status = 'active' | 'inactive' | 'archived' | 'deleted';
