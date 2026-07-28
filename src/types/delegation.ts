export const DelegationStatus = {
  DRAFT: 'DRAFT',
  APPROVED: 'APPROVED',
  ACKNOWLEDGED: 'ACKNOWLEDGED',
  IN_PROGRESS: 'IN_PROGRESS',
  COMPLETED: 'COMPLETED',
  CANCELLED: 'CANCELLED',
} as const;

export type DelegationStatus = (typeof DelegationStatus)[keyof typeof DelegationStatus];

export interface Delegation {
  id: string;
  po_id: string;
  po_number: string;
  supplier_name: string;
  delegated_from_id: string;
  delegated_to_id: string;
  role: string;
  start_date: string | null;
  end_date: string | null;
  status: DelegationStatus;
  created_date: string | null;
  total_value?: number;
}

export interface DelegationFilters {
  page?: number;
  page_size?: number;
  status?: DelegationStatus | '';
  search?: string;
  sort_by?: 'date_asc' | 'date_desc';
}
