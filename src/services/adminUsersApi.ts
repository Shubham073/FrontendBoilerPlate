import { API_ENDPOINTS } from '../api/endpoints';
import { httpClient } from './httpClient';
import type { AdminUser } from '../types/admin';
import type { UserRole } from '../types/auth';

export const adminUsersApi = {
  async getUsersByRole(role: UserRole): Promise<AdminUser[]> {
    const response = await httpClient.get<AdminUser[]>(API_ENDPOINTS.admin.users, {
      params: { role },
    });

    return response.data;
  },
};
