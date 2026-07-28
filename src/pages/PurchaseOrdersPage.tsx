import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Chip,
  Divider,
  IconButton,
  Link,
  Menu,
  MenuItem,
  Paper,
  Stack,
  Tab,
  TextField,
  Tabs,
  Tooltip,
  Typography,
} from '@mui/material';
import {
  DataGrid,
  GridToolbarColumnsButton,
  GridToolbarDensitySelector,
  GridToolbarExport,
  GridToolbarFilterButton,
  type GridColDef,
  type GridFilterModel,
  type GridPaginationModel,
  type GridSortModel,
} from '@mui/x-data-grid';
import SearchIcon from '@mui/icons-material/Search';
import ClearIcon from '@mui/icons-material/Clear';
import { useNavigate } from 'react-router-dom';
import { ConcessionActionDialog } from '../components/purchase-order-actions/ConcessionActionDialog';
import { MoveDateActionDialog } from '../components/purchase-order-actions/MoveDateActionDialog';
import { ProposeChangeDialog } from '../components/purchase-order-actions/ProposeChangeDialog';
import {
  SplitActionDialog,
  type SplitRowInput,
} from '../components/purchase-order-actions/SplitActionDialog';
import { UploadDocumentActionDialog } from '../components/purchase-order-actions/UploadDocumentActionDialog';
import { PurchaseOrderFilters } from '../components/purchase-orders/PurchaseOrderFilters';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import {
  clearActionError,
  setPage,
  setPageSize,
  setSearch,
  setSort,
  setStatus,
} from '../store/slices/purchaseOrdersSlice';
import {
  fetchPurchaseOrderLineItems,
  fetchPurchaseOrders,
  performPurchaseOrderLineAction,
  uploadPurchaseOrderLineDocument,
} from '../store/thunks/purchaseOrdersThunks';
import { UserRole } from '../types/auth';
import type {
  PurchaseOrder,
  PurchaseOrderLineRow,
  PurchaseOrderTabMode,
} from '../types/purchaseOrder';

const toCurrency = (value: number, currency: string): string =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(value);

const toDate = (value: string): string => {
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? value : parsed.toLocaleDateString();
};

type ActionDialogType =
  | 'NONE'
  | 'MOVE_IN'
  | 'MOVE_OUT'
  | 'SPLIT'
  | 'PROPOSE_CHANGE'
  | 'RAISE_CONCESSION'
  | 'UPLOAD_DOCUMENT';

interface TabConfig {
  label: string;
  mode: PurchaseOrderTabMode | null;
  lineItemsOnly: boolean;
}

const SUPPLIER_TABS: TabConfig[] = [
  { label: 'Action Required', mode: 'action_required', lineItemsOnly: true },
  { label: 'Exceptions', mode: 'exceptions_alerts', lineItemsOnly: true },
  { label: 'All Open PO', mode: null, lineItemsOnly: false },
];

const PS_TABS: TabConfig[] = [
  { label: 'PO To Review', mode: 'ready_to_review', lineItemsOnly: true },
  { label: 'Exceptions', mode: 'mrp_exception', lineItemsOnly: true },
  { label: 'All Open PO', mode: null, lineItemsOnly: false },
];

const SUPPLIER_ACTIONS = ['PROPOSE_CHANGE', 'RAISE_CONCESSION', 'UPLOAD_DOCUMENT', 'SPLIT'];
const PS_ACTIONS = ['MOVE_IN', 'MOVE_OUT', 'SPLIT'];

export function PurchaseOrdersPage() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const authRole = useAppSelector((state) => state.auth.role);
  const {
    data,
    lineItems,
    loading,
    actionLoading,
    error,
    actionError,
    rowCount,
    page,
    pageSize,
    search,
    status,
    sortBy,
    sortOrder,
  } = useAppSelector((state) => state.purchaseOrders);

  const tabs = authRole === UserRole.SUPPLIER ? SUPPLIER_TABS : PS_TABS;
  const [activeTab, setActiveTab] = useState(0);

  const [actionAnchorEl, setActionAnchorEl] = useState<HTMLElement | null>(null);
  const [activeLine, setActiveLine] = useState<PurchaseOrderLineRow | null>(null);
  const [activeDialog, setActiveDialog] = useState<ActionDialogType>('NONE');

  const [dialogNotes, setDialogNotes] = useState('');
  const [dialogDate, setDialogDate] = useState('');
  const [splitRows, setSplitRows] = useState<SplitRowInput[]>([{ quantity: '', deliveryDate: '' }]);
  const [proposedQuantity, setProposedQuantity] = useState('');
  const [proposedUnitPrice, setProposedUnitPrice] = useState('');
  const [proposedDeliveryDate, setProposedDeliveryDate] = useState('');
  const [concessionReason, setConcessionReason] = useState('');
  const [concessionDescription, setConcessionDescription] = useState('');
  const [uploadFile, setUploadFile] = useState<File | null>(null);
  const [uploadComments, setUploadComments] = useState('');
  const [showGridSearch, setShowGridSearch] = useState(false);
  const [quickFilterInput, setQuickFilterInput] = useState('');
  const [filterModel, setFilterModel] = useState<GridFilterModel>({
    items: [],
    quickFilterValues: [],
  });

  const selectedTab = tabs[activeTab] ?? tabs[0];

  const resetDialogState = () => {
    setDialogNotes('');
    setDialogDate('');
    setSplitRows([{ quantity: '', deliveryDate: '' }]);
    setProposedQuantity('');
    setProposedUnitPrice('');
    setProposedDeliveryDate('');
    setConcessionReason('');
    setConcessionDescription('');
    setUploadFile(null);
    setUploadComments('');
  };

  const closeDialogs = () => {
    setActiveDialog('NONE');
    setActiveLine(null);
    resetDialogState();
  };

  const refreshCurrentTab = useCallback(() => {
    if (selectedTab.lineItemsOnly && selectedTab.mode) {
      void dispatch(
        fetchPurchaseOrderLineItems({
          page: page + 1,
          page_size: pageSize,
          search: search || undefined,
          sort_by: sortBy || undefined,
          sort_order: sortOrder,
          tab_mode: selectedTab.mode,
          include_line_items_only: true,
        }),
      );
      return;
    }

    void dispatch(
      fetchPurchaseOrders({
        page: page + 1,
        page_size: pageSize,
        search: search || undefined,
        status: status || undefined,
        sort_by: sortBy || undefined,
        sort_order: sortOrder,
      }),
    );
  }, [
    dispatch,
    page,
    pageSize,
    search,
    sortBy,
    sortOrder,
    selectedTab.lineItemsOnly,
    selectedTab.mode,
    status,
  ]);

  useEffect(() => {
    refreshCurrentTab();
  }, [refreshCurrentTab]);

  useEffect(() => {
    dispatch(setPage(0));
    dispatch(clearActionError());
  }, [activeTab, dispatch]);

  const columns = useMemo<GridColDef<PurchaseOrder>[]>(
    () => [
      {
        field: 'po_number',
        headerName: 'PO Number',
        minWidth: 180,
        flex: 0.9,
        renderCell: (params) => (
          <Link
            component="button"
            underline="hover"
            onClick={() => navigate(`/purchase-orders/${params.row.id}`)}
          >
            {params.row.po_number}
          </Link>
        ),
      },
      { field: 'supplier_name', headerName: 'Supplier', minWidth: 220, flex: 1.2 },
      {
        field: 'status',
        headerName: 'Status',
        minWidth: 170,
        flex: 0.8,
        renderCell: (params) => (
          <Chip size="small" label={params.row.status} color="primary" variant="outlined" />
        ),
      },
      {
        field: 'delivery_date',
        headerName: 'Delivery Date',
        minWidth: 150,
        flex: 0.8,
        valueFormatter: (value) => (typeof value === 'string' ? toDate(value) : '-'),
      },
      {
        field: 'total_value',
        headerName: 'Total Value',
        minWidth: 160,
        flex: 0.9,
        valueFormatter: (value, row) =>
          typeof value === 'number' ? toCurrency(value, row.currency || 'USD') : '-',
      },
      {
        field: 'line_items',
        headerName: 'Line Items',
        minWidth: 110,
        flex: 0.5,
        valueGetter: (_, row) => row.line_items.length,
      },
    ],
    [navigate],
  );

  const lineColumns = useMemo<GridColDef<PurchaseOrderLineRow>[]>(
    () => [
      {
        field: 'po_number',
        headerName: 'PO Number',
        minWidth: 180,
        flex: 0.85,
        renderCell: (params) => (
          <Link
            component="button"
            underline="hover"
            onClick={() => navigate(`/purchase-orders/${params.row.po_id}`)}
          >
            {params.row.po_number}
          </Link>
        ),
      },
      { field: 'supplier_name', headerName: 'Supplier', minWidth: 210, flex: 1 },
      { field: 'material_code', headerName: 'Material', minWidth: 160, flex: 0.8 },
      { field: 'description', headerName: 'Description', minWidth: 220, flex: 1.2 },
      { field: 'quantity', headerName: 'Qty', minWidth: 90, flex: 0.4 },
      {
        field: 'required_in_house_date',
        headerName: 'Need By',
        minWidth: 130,
        flex: 0.6,
        valueFormatter: (value) => (typeof value === 'string' ? toDate(value) : '-'),
      },
      {
        field: 'status',
        headerName: 'Status',
        minWidth: 160,
        flex: 0.7,
        renderCell: (params) => (
          <Chip size="small" label={params.row.status} variant="outlined" color="primary" />
        ),
      },
      {
        field: 'actions',
        headerName: '',
        minWidth: 120,
        sortable: false,
        renderCell: (params) => (
          <Button
            size="small"
            variant="outlined"
            onClick={(event) => {
              setActiveLine(params.row);
              setActionAnchorEl(event.currentTarget);
            }}
          >
            Actions
          </Button>
        ),
      },
    ],
    [navigate],
  );

  const availableActions = authRole === UserRole.SUPPLIER ? SUPPLIER_ACTIONS : PS_ACTIONS;

  const openActionDialog = (action: ActionDialogType) => {
    setActionAnchorEl(null);
    setActiveDialog(action);
  };

  const submitLineAction = async (action: ActionDialogType) => {
    if (!activeLine) {
      return;
    }

    const lineId = activeLine.line_id || activeLine.id;
    if (!lineId) {
      return;
    }

    if (action === 'UPLOAD_DOCUMENT') {
      if (!uploadFile) {
        return;
      }

      const uploadResult = await dispatch(
        uploadPurchaseOrderLineDocument({
          poId: activeLine.po_id,
          lineItemId: lineId,
          file: uploadFile,
          comments: uploadComments,
          documentTagTo: 'LINE_ITEM',
        }),
      );

      if (uploadPurchaseOrderLineDocument.fulfilled.match(uploadResult)) {
        closeDialogs();
        refreshCurrentTab();
      }
      return;
    }

    const payloadBase = {
      poId: activeLine.po_id,
      payload: {
        action,
        line_item_id: lineId,
        notes: dialogNotes || undefined,
      },
    };

    let result;
    if (action === 'MOVE_IN') {
      result = await dispatch(
        performPurchaseOrderLineAction({
          ...payloadBase,
          payload: {
            ...payloadBase.payload,
            move_in_date: dialogDate,
          },
        }),
      );
    } else if (action === 'MOVE_OUT') {
      result = await dispatch(
        performPurchaseOrderLineAction({
          ...payloadBase,
          payload: {
            ...payloadBase.payload,
            move_out_date: dialogDate,
          },
        }),
      );
    } else if (action === 'SPLIT') {
      result = await dispatch(
        performPurchaseOrderLineAction({
          ...payloadBase,
          payload: {
            ...payloadBase.payload,
            splits: splitRows.map((row) => ({
              quantity: Number(row.quantity),
              delivery_date: row.deliveryDate,
            })),
          },
        }),
      );
    } else if (action === 'PROPOSE_CHANGE') {
      result = await dispatch(
        performPurchaseOrderLineAction({
          ...payloadBase,
          payload: {
            ...payloadBase.payload,
            proposed_quantity: proposedQuantity ? Number(proposedQuantity) : undefined,
            proposed_unit_price: proposedUnitPrice ? Number(proposedUnitPrice) : undefined,
            proposed_delivery_date: proposedDeliveryDate || undefined,
          },
        }),
      );
    } else {
      result = await dispatch(
        performPurchaseOrderLineAction({
          ...payloadBase,
          payload: {
            ...payloadBase.payload,
            concession_reason: concessionReason,
            concession_description: concessionDescription || undefined,
          },
        }),
      );
    }

    if (performPurchaseOrderLineAction.fulfilled.match(result)) {
      closeDialogs();
      refreshCurrentTab();
    }
  };

  const handlePagination = (model: GridPaginationModel) => {
    if (model.page !== page) {
      dispatch(setPage(model.page));
    }

    if (model.pageSize !== pageSize) {
      dispatch(setPageSize(model.pageSize));
    }
  };

  const handleSortModel = (model: GridSortModel) => {
    const item = model[0];
    if (!item?.field || !item.sort) {
      dispatch(setSort({ sortBy: 'delivery_date', sortOrder: 'desc' }));
      return;
    }

    dispatch(setSort({ sortBy: item.field, sortOrder: item.sort }));
  };

  const resetFilters = () => {
    dispatch(setSearch(''));
    dispatch(setStatus(''));
  };

  const updateQuickFilter = (value: string) => {
    setQuickFilterInput(value);
    setFilterModel((prev) => ({
      ...prev,
      quickFilterValues: value
        .split(' ')
        .map((token) => token.trim())
        .filter((token) => token.length > 0),
    }));
  };

  const gridToolbar = () => (
    <Stack direction="row" sx={{ width: '100%', justifyContent: 'flex-end' }}>
      <Box sx={{ display: 'flex', alignItems: 'center', pr: 1, py: 0.5, gap: 0.5 }}>
        <Tooltip title={showGridSearch ? 'Hide search' : 'Search'}>
          <IconButton size="small" onClick={() => setShowGridSearch((prev) => !prev)}>
            <SearchIcon fontSize="small" />
          </IconButton>
        </Tooltip>
        <Box
          sx={{
            width: showGridSearch ? 240 : 0,
            opacity: showGridSearch ? 1 : 0,
            overflow: 'hidden',
            transition: 'width 180ms ease, opacity 120ms ease',
          }}
        >
          <TextField
            size="small"
            value={quickFilterInput}
            placeholder="Search"
            onChange={(event) => updateQuickFilter(event.target.value)}
            fullWidth
            slotProps={{
              input: {
                endAdornment: quickFilterInput ? (
                  <IconButton size="small" onClick={() => updateQuickFilter('')}>
                    <ClearIcon fontSize="small" />
                  </IconButton>
                ) : null,
              },
            }}
          />
        </Box>
        <Divider
          orientation="vertical"
          flexItem
          sx={{ mx: 0.5, height: 28, alignSelf: 'center' }}
        />
        <GridToolbarColumnsButton />
        <GridToolbarFilterButton />
        <GridToolbarDensitySelector />
        <GridToolbarExport />
      </Box>
    </Stack>
  );

  return (
    <Stack spacing={2}>
      <Stack spacing={0.5}>
        <Typography variant="h4">Purchase Orders</Typography>
        <Typography color="text.secondary">
          Review open orders and drill into line-level details.
        </Typography>
      </Stack>
      <Paper
        sx={{
          p: 0,
          border: '1.5px solid #CFCFCF',
          borderRadius: 0,
          boxShadow: 'none',
        }}
      >
        <Tabs
          value={activeTab}
          onChange={(_, value: number) => setActiveTab(value)}
          sx={{
            minHeight: 40,
            '& .MuiTab-root': {
              minHeight: 40,
              textTransform: 'none',
              fontWeight: 600,
              fontSize: 13,
              px: 2,
            },
            '& .MuiTabs-indicator': {
              height: 2,
            },
          }}
        >
          {tabs.map((tab) => (
            <Tab key={tab.label} label={tab.label} />
          ))}
        </Tabs>
      </Paper>
      <PurchaseOrderFilters
        search={search}
        status={status}
        onSearchChange={(value) => dispatch(setSearch(value))}
        onStatusChange={(value) => dispatch(setStatus(value))}
        onReset={resetFilters}
      />
      {error ? <Alert severity="error">{error}</Alert> : null}
      {actionError ? <Alert severity="error">{actionError}</Alert> : null}
      <Paper
        sx={{
          height: 620,
          p: 0,
          border: '1.5px solid #CFCFCF',
          borderRadius: 0,
          boxShadow: 'none',
        }}
      >
        {selectedTab.lineItemsOnly ? (
          <DataGrid
            rows={lineItems}
            columns={lineColumns}
            getRowId={(row) => row.id}
            loading={loading}
            disableRowSelectionOnClick
            rowCount={rowCount}
            pageSizeOptions={[10, 20, 50]}
            paginationMode="server"
            sortingMode="server"
            paginationModel={{ page, pageSize }}
            onPaginationModelChange={handlePagination}
            onSortModelChange={handleSortModel}
            rowHeight={35}
            columnHeaderHeight={40}
            filterModel={filterModel}
            onFilterModelChange={setFilterModel}
            slots={{ toolbar: gridToolbar }}
            sx={{
              border: 0,
              borderRadius: 0,
              '& .MuiDataGrid-columnHeaders': {
                borderBottom: '1px solid #d6dde8',
              },
              '& .MuiDataGrid-cell': {
                borderBottom: '1px solid #eef2f7',
                fontSize: 13,
              },
              '& .MuiDataGrid-row:hover': {
                backgroundColor: '#F8EFE7',
              },
              '& .MuiDataGrid-toolbarContainer': {
                justifyContent: 'flex-end',
                borderBottom: '1px solid #d6dde8',
                px: 1,
                py: 0.25,
              },
            }}
          />
        ) : (
          <DataGrid
            rows={data}
            columns={columns}
            getRowId={(row) => row.id}
            loading={loading}
            disableRowSelectionOnClick
            rowCount={rowCount}
            pageSizeOptions={[10, 20, 50]}
            paginationMode="server"
            sortingMode="server"
            paginationModel={{ page, pageSize }}
            onPaginationModelChange={handlePagination}
            onSortModelChange={handleSortModel}
            rowHeight={35}
            columnHeaderHeight={40}
            filterModel={filterModel}
            onFilterModelChange={setFilterModel}
            slots={{ toolbar: gridToolbar }}
            sx={{
              border: 0,
              borderRadius: 0,
              '& .MuiDataGrid-columnHeaders': {
                borderBottom: '1px solid #d6dde8',
              },
              '& .MuiDataGrid-cell': {
                borderBottom: '1px solid #eef2f7',
                fontSize: 13,
              },
              '& .MuiDataGrid-row:hover': {
                backgroundColor: '#F8EFE7',
              },
              '& .MuiDataGrid-toolbarContainer': {
                justifyContent: 'flex-end',
                borderBottom: '1px solid #d6dde8',
                px: 1,
                py: 0.25,
              },
            }}
          />
        )}
      </Paper>

      <Menu
        anchorEl={actionAnchorEl}
        open={Boolean(actionAnchorEl)}
        onClose={() => setActionAnchorEl(null)}
      >
        {availableActions.map((action) => (
          <MenuItem key={action} onClick={() => openActionDialog(action as ActionDialogType)}>
            {action.replaceAll('_', ' ')}
          </MenuItem>
        ))}
      </Menu>

      <MoveDateActionDialog
        open={activeDialog === 'MOVE_IN'}
        title="Move In"
        dateLabel="Required In-House Date"
        dateValue={dialogDate}
        notes={dialogNotes}
        loading={actionLoading}
        onDateChange={setDialogDate}
        onNotesChange={setDialogNotes}
        onClose={closeDialogs}
        onSubmit={() => submitLineAction('MOVE_IN')}
      />

      <MoveDateActionDialog
        open={activeDialog === 'MOVE_OUT'}
        title="Move Out"
        dateLabel="Shipment Date"
        dateValue={dialogDate}
        notes={dialogNotes}
        loading={actionLoading}
        onDateChange={setDialogDate}
        onNotesChange={setDialogNotes}
        onClose={closeDialogs}
        onSubmit={() => submitLineAction('MOVE_OUT')}
      />

      <SplitActionDialog
        open={activeDialog === 'SPLIT'}
        rows={splitRows}
        notes={dialogNotes}
        loading={actionLoading}
        onChangeRow={(index, next) =>
          setSplitRows((prev) => prev.map((row, rowIndex) => (rowIndex === index ? next : row)))
        }
        onAddRow={() => setSplitRows((prev) => [...prev, { quantity: '', deliveryDate: '' }])}
        onRemoveRow={(index) =>
          setSplitRows((prev) => prev.filter((_, rowIndex) => rowIndex !== index))
        }
        onNotesChange={setDialogNotes}
        onClose={closeDialogs}
        onSubmit={() => submitLineAction('SPLIT')}
      />

      <ProposeChangeDialog
        open={activeDialog === 'PROPOSE_CHANGE'}
        quantity={proposedQuantity}
        unitPrice={proposedUnitPrice}
        deliveryDate={proposedDeliveryDate}
        notes={dialogNotes}
        loading={actionLoading}
        onQuantityChange={setProposedQuantity}
        onUnitPriceChange={setProposedUnitPrice}
        onDeliveryDateChange={setProposedDeliveryDate}
        onNotesChange={setDialogNotes}
        onClose={closeDialogs}
        onSubmit={() => submitLineAction('PROPOSE_CHANGE')}
      />

      <ConcessionActionDialog
        open={activeDialog === 'RAISE_CONCESSION'}
        reason={concessionReason}
        description={concessionDescription}
        notes={dialogNotes}
        loading={actionLoading}
        onReasonChange={setConcessionReason}
        onDescriptionChange={setConcessionDescription}
        onNotesChange={setDialogNotes}
        onClose={closeDialogs}
        onSubmit={() => submitLineAction('RAISE_CONCESSION')}
      />

      <UploadDocumentActionDialog
        open={activeDialog === 'UPLOAD_DOCUMENT'}
        comments={uploadComments}
        loading={actionLoading}
        fileName={uploadFile?.name ?? ''}
        onFileChange={setUploadFile}
        onCommentsChange={setUploadComments}
        onClose={closeDialogs}
        onSubmit={() => submitLineAction('UPLOAD_DOCUMENT')}
      />
    </Stack>
  );
}
