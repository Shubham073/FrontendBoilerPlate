import { API_ENDPOINTS } from '../api/endpoints';
import { httpClient } from './httpClient';
import type {
  AuthResponse,
  ProcurementLoginRequest,
  SupplierLoginRequest,
  UserRole,
} from '../types/auth';

export type LoginMode = 'procurement' | 'supplier';

export interface LoginPayload {
  mode: LoginMode;
  email: string;
  password?: string;
}

export interface LoginResponse {
  accessToken: string;
  displayName: string;
  role: UserRole;
  userId: string;
}

export const authApi = {
  async login(payload: LoginPayload): Promise<LoginResponse> {
    let response: AuthResponse;

    if (payload.mode === 'procurement') {
      const body: ProcurementLoginRequest = { email: payload.email };
      const result = await httpClient.post<AuthResponse>(API_ENDPOINTS.auth.procurementLogin, body);
      response = result.data;
    } else {
      const body: SupplierLoginRequest = {
        email: payload.email,
        password: payload.password ?? '',
      };
      const result = await httpClient.post<AuthResponse>(API_ENDPOINTS.auth.supplierLogin, body);
      response = result.data;
    }

    return {
      accessToken: response.access_token,
      displayName: response.user.name,
      role: response.role,
      userId: response.user.id,
    };
  },
};
