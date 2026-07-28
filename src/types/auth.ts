export const UserRole = {
  ADMIN: 'ADMIN',
  PROCUREMENT_SPECIALIST: 'PROCUREMENT_SPECIALIST',
  SUPPLIER: 'SUPPLIER',
} as const;

export type UserRole = (typeof UserRole)[keyof typeof UserRole];

export interface AppUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  supplier_number?: string;
  supplier_msid?: number | null;
}

export interface AuthResponse {
  access_token: string;
  token_type: string;
  role: UserRole;
  user: AppUser;
}

export interface ProcurementLoginRequest {
  email: string;
}

export interface SupplierLoginRequest {
  email: string;
  password: string;
}
