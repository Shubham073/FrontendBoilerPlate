import { createAsyncThunk } from '@reduxjs/toolkit';
import { purchaseOrdersApi } from '../../services/purchaseOrdersApi';
import type {
  PaginatedResponse,
  PurchaseOrder,
  PurchaseOrderActionRequest,
  PurchaseOrderFilters,
  PurchaseOrderLineRow,
  PurchaseOrderUploadPayload,
} from '../../types/purchaseOrder';

export const fetchPurchaseOrders = createAsyncThunk<
  PaginatedResponse<PurchaseOrder>,
  PurchaseOrderFilters,
  { rejectValue: string }
>('purchaseOrders/fetchList', async (filters, { rejectWithValue }) => {
  try {
    return await purchaseOrdersApi.getPurchaseOrders(filters);
  } catch (error) {
    if (error instanceof Error) {
      return rejectWithValue(error.message);
    }

    return rejectWithValue('Failed to load purchase orders.');
  }
});

export const fetchPurchaseOrderById = createAsyncThunk<
  PurchaseOrder,
  string,
  { rejectValue: string }
>('purchaseOrders/fetchById', async (poId, { rejectWithValue }) => {
  try {
    return await purchaseOrdersApi.getPurchaseOrderById(poId);
  } catch (error) {
    if (error instanceof Error) {
      return rejectWithValue(error.message);
    }

    return rejectWithValue('Failed to load purchase order details.');
  }
});

export const fetchPurchaseOrderLineItems = createAsyncThunk<
  PaginatedResponse<PurchaseOrderLineRow>,
  PurchaseOrderFilters,
  { rejectValue: string }
>('purchaseOrders/fetchLineItems', async (filters, { rejectWithValue }) => {
  try {
    return await purchaseOrdersApi.getPurchaseOrderLineItems(filters);
  } catch (error) {
    if (error instanceof Error) {
      return rejectWithValue(error.message);
    }

    return rejectWithValue('Failed to load purchase order line items.');
  }
});

export const performPurchaseOrderLineAction = createAsyncThunk<
  void,
  { poId: string; payload: PurchaseOrderActionRequest },
  { rejectValue: string }
>('purchaseOrders/performLineAction', async ({ poId, payload }, { rejectWithValue }) => {
  try {
    await purchaseOrdersApi.performLineAction(poId, payload);
  } catch (error) {
    if (error instanceof Error) {
      return rejectWithValue(error.message);
    }

    return rejectWithValue('Failed to execute line action.');
  }
});

export const uploadPurchaseOrderLineDocument = createAsyncThunk<
  void,
  PurchaseOrderUploadPayload,
  { rejectValue: string }
>('purchaseOrders/uploadLineDocument', async (payload, { rejectWithValue }) => {
  try {
    await purchaseOrdersApi.uploadLineDocument(payload);
  } catch (error) {
    if (error instanceof Error) {
      return rejectWithValue(error.message);
    }

    return rejectWithValue('Failed to upload document.');
  }
});
