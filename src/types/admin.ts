import type { AppUser } from './auth';

export interface AdminUser extends AppUser {
  phone?: string;
  address?: string;
  site?: string;
}
