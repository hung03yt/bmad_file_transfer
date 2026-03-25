/**
 * File Type Definition
 * 
 * TypeScript type definitions for file-related data.
 */

export interface FileData {
  id: number;
  user_id: number;
  name: string;
  path: string;
  mime_type: string | null;
  size: number;
  status: 'pending' | 'approved' | 'rejected';
  rejection_reason: string | null;
  approved_by: number | null;
  approved_at: string | null;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
  user?: UserData;
  approver?: UserData;
}

export interface UserData {
  id: number;
  name: string;
  email: string;
  email_verified_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface NotificationData {
  id: number;
  user_id: number;
  type: string;
  title: string;
  message: string;
  data: Record<string, unknown> | null;
  is_read: boolean;
  created_at: string;
  updated_at: string;
}

export interface FileUploadResponse {
  success: boolean;
  message: string;
  file?: FileData;
}

export interface PaginatedFiles {
  data: FileData[];
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
}

export interface FileFilters {
  status?: 'pending' | 'approved' | 'rejected';
  search?: string;
  sort?: string;
  direction?: 'asc' | 'desc';
}

export interface DashboardStats {
  totalFiles: number;
  pendingFiles: number;
  approvedFiles: number;
  rejectedFiles: number;
}
