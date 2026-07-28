import { API_ENDPOINTS } from '../api/endpoints';
import { httpClient } from './httpClient';
import type {
  PaginatedResponse,
  PurchaseOrder,
  PurchaseOrderActionRequest,
  PurchaseOrderFilters,
  PurchaseOrderLineRow,
  PurchaseOrderUploadPayload,
} from '../types/purchaseOrder';

const normalizeOrder = (input: PurchaseOrder): PurchaseOrder => ({
  ...input,
  line_items: input.line_items ?? [],
  status_history: input.status_history ?? [],
});

export const purchaseOrdersApi = {
  async getPurchaseOrders(
    filters: PurchaseOrderFilters,
  ): Promise<PaginatedResponse<PurchaseOrder>> {
    const response = await httpClient.get<PaginatedResponse<PurchaseOrder>>(
      API_ENDPOINTS.purchaseOrders.list,
      {
        params: filters,
      },
    );

    return {
      ...response.data,
      data: response.data.data.map(normalizeOrder),
    };
  },

  async getPurchaseOrderById(poId: string): Promise<PurchaseOrder> {
    const response = await httpClient.get<PurchaseOrder>(API_ENDPOINTS.purchaseOrders.byId(poId));
    return normalizeOrder(response.data);
  },

  async getPurchaseOrderLineItems(
    filters: PurchaseOrderFilters,
  ): Promise<PaginatedResponse<PurchaseOrderLineRow>> {
    const response = await httpClient.get<PaginatedResponse<PurchaseOrderLineRow>>(
      API_ENDPOINTS.purchaseOrders.list,
      {
        params: {
          ...filters,
          include_line_items_only: true,
        },
      },
    );

    return response.data;
  },

  async performLineAction(
    poId: string,
    payload: PurchaseOrderActionRequest,
  ): Promise<PurchaseOrder> {
    const response = await httpClient.post<PurchaseOrder>(
      API_ENDPOINTS.purchaseOrders.actions(poId),
      payload,
    );
    return normalizeOrder(response.data);
  },

  async uploadLineDocument(payload: PurchaseOrderUploadPayload): Promise<void> {
    const formData = new FormData();
    formData.append('line_item_id', payload.lineItemId);
    formData.append('file', payload.file);
    formData.append('comments', payload.comments ?? '');
    formData.append('document_tag_to', payload.documentTagTo ?? 'LINE_ITEM');

    await httpClient.post(`/po/${payload.poId}/documents/upload`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
};
