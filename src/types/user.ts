import type { UserRole } from '@/store/auth';

export type User = {
  id: string;
  email: string;
  username: string;
  name?: string;
  role: UserRole;
  is_active: boolean;
  is_verified: boolean;
  phone_number?: string;
  organization?: string;
  region?: string;
  prefecture?: string;
  country?: string;
  bio?: string;
  avatar_url?: string;
  language: string;
  created_at: string;
  updated_at: string;
  last_login?: string;
};

export type PaginatedUsers = {
  users: User[];
  total: number;
  page: number;
  per_page: number;
  pages: number;
};