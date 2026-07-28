import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import {
  fetchPurchaseOrderById,
  fetchPurchaseOrderLineItems,
  fetchPurchaseOrders,
  performPurchaseOrderLineAction,
  uploadPurchaseOrderLineDocument,
} from '../thunks/purchaseOrdersThunks';
import type { PurchaseOrder, PurchaseOrderLineRow } from '../../types/purchaseOrder';

interface PurchaseOrdersState {
  data: PurchaseOrder[];
  lineItems: PurchaseOrderLineRow[];
  selected: PurchaseOrder | null;
  loading: boolean;
  detailsLoading: boolean;
  actionLoading: boolean;
  error: string | null;
  actionError: string | null;
  rowCount: number;
  page: number;
  pageSize: number;
  search: string;
  status: string;
  sortBy: string;
  sortOrder: 'asc' | 'desc';
}

const initialState: PurchaseOrdersState = {
  data: [],
  lineItems: [],
  selected: null,
  loading: false,
  detailsLoading: false,
  actionLoading: false,
  error: null,
  actionError: null,
  rowCount: 0,
  page: 0,
  pageSize: 20,
  search: '',
  status: '',
  sortBy: 'delivery_date',
  sortOrder: 'desc',
};

const purchaseOrdersSlice = createSlice({
  name: 'purchaseOrders',
  initialState,
  reducers: {
    setPage: (state, action: PayloadAction<number>) => {
      state.page = action.payload;
    },
    setPageSize: (state, action: PayloadAction<number>) => {
      state.pageSize = action.payload;
      state.page = 0;
    },
    setSearch: (state, action: PayloadAction<string>) => {
      state.search = action.payload;
      state.page = 0;
    },
    setStatus: (state, action: PayloadAction<string>) => {
      state.status = action.payload;
      state.page = 0;
    },
    setSort: (state, action: PayloadAction<{ sortBy: string; sortOrder: 'asc' | 'desc' }>) => {
      state.sortBy = action.payload.sortBy;
      state.sortOrder = action.payload.sortOrder;
    },
    clearSelectedPurchaseOrder: (state) => {
      state.selected = null;
    },
    clearActionError: (state) => {
      state.actionError = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPurchaseOrders.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPurchaseOrders.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload.data;
        state.lineItems = [];
        state.rowCount = action.payload.total;
      })
      .addCase(fetchPurchaseOrders.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? 'Failed to load purchase orders.';
      })
      .addCase(fetchPurchaseOrderById.pending, (state) => {
        state.detailsLoading = true;
        state.error = null;
      })
      .addCase(fetchPurchaseOrderById.fulfilled, (state, action) => {
        state.detailsLoading = false;
        state.selected = action.payload;
      })
      .addCase(fetchPurchaseOrderById.rejected, (state, action) => {
        state.detailsLoading = false;
        state.error = action.payload ?? 'Failed to load purchase order details.';
      })
      .addCase(fetchPurchaseOrderLineItems.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPurchaseOrderLineItems.fulfilled, (state, action) => {
        state.loading = false;
        state.lineItems = action.payload.data;
        state.data = [];
        state.rowCount = action.payload.total;
      })
      .addCase(fetchPurchaseOrderLineItems.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? 'Failed to load purchase order line items.';
      })
      .addCase(performPurchaseOrderLineAction.pending, (state) => {
        state.actionLoading = true;
        state.actionError = null;
      })
      .addCase(performPurchaseOrderLineAction.fulfilled, (state) => {
        state.actionLoading = false;
      })
      .addCase(performPurchaseOrderLineAction.rejected, (state, action) => {
        state.actionLoading = false;
        state.actionError = action.payload ?? 'Failed to execute line action.';
      })
      .addCase(uploadPurchaseOrderLineDocument.pending, (state) => {
        state.actionLoading = true;
        state.actionError = null;
      })
      .addCase(uploadPurchaseOrderLineDocument.fulfilled, (state) => {
        state.actionLoading = false;
      })
      .addCase(uploadPurchaseOrderLineDocument.rejected, (state, action) => {
        state.actionLoading = false;
        state.actionError = action.payload ?? 'Failed to upload document.';
      });
  },
});

export const {
  setPage,
  setPageSize,
  setSearch,
  setStatus,
  setSort,
  clearSelectedPurchaseOrder,
  clearActionError,
} = purchaseOrdersSlice.actions;

export const purchaseOrdersReducer = purchaseOrdersSlice.reducer;
