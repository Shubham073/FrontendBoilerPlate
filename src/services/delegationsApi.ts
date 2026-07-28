import { API_ENDPOINTS } from '../api/endpoints';
import { httpClient } from './httpClient';
import type { Delegation, DelegationFilters } from '../types/delegation';
import type { PaginatedResponse } from '../types/purchaseOrder';

export const delegationsApi = {
  async getDelegations(filters: DelegationFilters): Promise<PaginatedResponse<Delegation>> {
    const response = await httpClient.get<PaginatedResponse<Delegation>>(
      API_ENDPOINTS.delegations.list,
      {
        params: filters,
      },
    );
    return response.data;
  },

  async createDelegation(payload: Partial<Delegation>): Promise<Delegation> {
    const response = await httpClient.post<Delegation>(API_ENDPOINTS.delegations.list, payload);
    return response.data;
  },

  async deleteDelegation(delegationId: string): Promise<void> {
    await httpClient.delete(API_ENDPOINTS.delegations.byId(delegationId));
  },
};
