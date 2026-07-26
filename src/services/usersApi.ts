import type { User } from '../types/user';
import { httpClient } from './httpClient';
import { API_ENDPOINTS } from '../utils/constants';

export const usersApi = {
  async getUsers(): Promise<User[]> {
    const response = await httpClient.get<User[]>(API_ENDPOINTS.users, {
      params: { _limit: 12 },
    });

    return response.data;
  },
};
