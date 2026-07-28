import { useEffect, useMemo, useState } from 'react';
import {
  Alert,
  Button,
  Chip,
  IconButton,
  MenuItem,
  Paper,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import DeleteOutlineOutlinedIcon from '@mui/icons-material/DeleteOutlineOutlined';
import { DataGrid, type GridColDef, type GridPaginationModel } from '@mui/x-data-grid';
import { useNavigate } from 'react-router-dom';
import { adminUsersApi } from '../services/adminUsersApi';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import {
  clearDelegationsMessage,
  setDelegationsPage,
  setDelegationsPageSize,
  setDelegationsSearch,
  setDelegationsStatus,
} from '../store/slices/delegationsSlice';
import { fetchPurchaseOrders } from '../store/thunks/purchaseOrdersThunks';
import {
  createDelegation,
  deleteDelegation,
  fetchDelegations,
} from '../store/thunks/delegationsThunks';
import type { AdminUser } from '../types/admin';
import { UserRole } from '../types/auth';
import { DelegationStatus } from '../types/delegation';

const STATUS_OPTIONS = ['', ...Object.values(DelegationStatus)];

const statusColorMap: Record<
  DelegationStatus,
  'default' | 'success' | 'warning' | 'error' | 'info'
> = {
  [DelegationStatus.DRAFT]: 'info',
  [DelegationStatus.APPROVED]: 'success',
  [DelegationStatus.ACKNOWLEDGED]: 'info',
  [DelegationStatus.IN_PROGRESS]: 'warning',
  [DelegationStatus.COMPLETED]: 'success',
  [DelegationStatus.CANCELLED]: 'error',
};

export function DelegationPage() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const auth = useAppSelector((state) => state.auth);
  const poState = useAppSelector((state) => state.purchaseOrders);
  const delegationState = useAppSelector((state) => state.delegations);

  const [procurementUsers, setProcurementUsers] = useState<AdminUser[]>([]);
  const [form, setForm] = useState({
    poId: '',
    delegatedToId: '',
    startDate: '',
    endDate: '',
  });

  useEffect(() => {
    const run = async () => {
      const users = await adminUsersApi.getUsersByRole(UserRole.PROCUREMENT_SPECIALIST);
      setProcurementUsers(users);
    };

    void run();
  }, []);

  useEffect(() => {
    if (poState.data.length === 0) {
      void dispatch(fetchPurchaseOrders({ page: 1, page_size: 100 }));
    }
  }, [dispatch, poState.data.length]);

  useEffect(() => {
    void dispatch(
      fetchDelegations({
        page: delegationState.page + 1,
        page_size: delegationState.pageSize,
        search: delegationState.search || undefined,
        status: (delegationState.status as DelegationStatus | '') || undefined,
        sort_by: 'date_desc',
      }),
    );
  }, [
    delegationState.page,
    delegationState.pageSize,
    delegationState.search,
    delegationState.status,
    dispatch,
  ]);

  useEffect(() => {
    if (delegationState.error || delegationState.successMessage) {
      const timer = window.setTimeout(() => {
        dispatch(clearDelegationsMessage());
      }, 2600);

      return () => window.clearTimeout(timer);
    }

    return undefined;
  }, [delegationState.error, delegationState.successMessage, dispatch]);

  const poOptions = useMemo(() => poState.data.slice(0, 100), [poState.data]);

  const submitDelegation = async () => {
    const selectedPo = poOptions.find((item) => item.id === form.poId);
    const selectedUser = procurementUsers.find((item) => item.id === form.delegatedToId);

    if (
      !selectedPo ||
      !selectedUser ||
      !form.startDate ||
      !form.endDate ||
      !auth.userId ||
      !auth.displayName
    ) {
      return;
    }

    await dispatch(
      createDelegation({
        po_id: selectedPo.id,
        po_number: selectedPo.po_number,
        supplier_name: selectedPo.supplier_name,
        delegated_from_id: auth.userId,
        delegated_to_id: selectedUser.id,
        role: UserRole.PROCUREMENT_SPECIALIST,
        start_date: form.startDate,
        end_date: form.endDate,
        total_value: selectedPo.total_value,
      }),
    );

    setForm({
      poId: '',
      delegatedToId: '',
      startDate: '',
      endDate: '',
    });
  };

  const columns: GridColDef<(typeof delegationState.data)[number]>[] = [
    {
      field: 'po_number',
      headerName: 'PO Number',
      minWidth: 170,
      flex: 0.9,
      renderCell: (params) => (
        <Button variant="text" onClick={() => navigate(`/purchase-orders/${params.row.po_id}`)}>
          {params.row.po_number}
        </Button>
      ),
    },
    { field: 'supplier_name', headerName: 'Supplier', minWidth: 200, flex: 1.1 },
    { field: 'delegated_from_id', headerName: 'Delegated From', minWidth: 150, flex: 0.8 },
    { field: 'delegated_to_id', headerName: 'Delegated To', minWidth: 150, flex: 0.8 },
    {
      field: 'status',
      headerName: 'Status',
      minWidth: 130,
      flex: 0.7,
      renderCell: (params) => (
        <Chip size="small" color={statusColorMap[params.row.status]} label={params.row.status} />
      ),
    },
    { field: 'start_date', headerName: 'Start Date', minWidth: 130, flex: 0.7 },
    { field: 'end_date', headerName: 'End Date', minWidth: 130, flex: 0.7 },
    {
      field: 'actions',
      headerName: '',
      width: 70,
      sortable: false,
      renderCell: (params) => (
        <IconButton
          size="small"
          onClick={() => {
            const ok = window.confirm(`Delete delegation for ${params.row.po_number}?`);
            if (ok) {
              void dispatch(deleteDelegation(params.row.id));
            }
          }}
        >
          <DeleteOutlineOutlinedIcon fontSize="small" />
        </IconButton>
      ),
    },
  ];

  const updatePagination = (model: GridPaginationModel) => {
    if (model.page !== delegationState.page) {
      dispatch(setDelegationsPage(model.page));
    }

    if (model.pageSize !== delegationState.pageSize) {
      dispatch(setDelegationsPageSize(model.pageSize));
    }
  };

  return (
    <Stack spacing={2}>
      <Stack spacing={0.5}>
        <Typography variant="h4">Delegation</Typography>
        <Typography color="text.secondary">
          Assign and track delegated procurement responsibilities.
        </Typography>
      </Stack>

      {delegationState.error ? <Alert severity="error">{delegationState.error}</Alert> : null}
      {delegationState.successMessage ? (
        <Alert severity="success">{delegationState.successMessage}</Alert>
      ) : null}

      <Paper sx={{ p: 2 }}>
        <Stack direction={{ xs: 'column', md: 'row' }} spacing={2}>
          <TextField
            label="PO"
            value={form.poId}
            onChange={(event) => setForm((prev) => ({ ...prev, poId: event.target.value }))}
            select
            size="small"
            sx={{ minWidth: 200 }}
          >
            {poOptions.map((po) => (
              <MenuItem key={po.id} value={po.id}>
                {po.po_number} - {po.supplier_name}
              </MenuItem>
            ))}
          </TextField>

          <TextField
            label="Delegate To"
            value={form.delegatedToId}
            onChange={(event) =>
              setForm((prev) => ({ ...prev, delegatedToId: event.target.value }))
            }
            select
            size="small"
            sx={{ minWidth: 220 }}
          >
            {procurementUsers
              .filter((user) => user.id !== auth.userId)
              .map((user) => (
                <MenuItem key={user.id} value={user.id}>
                  {user.name}
                </MenuItem>
              ))}
          </TextField>

          <TextField
            label="Start Date"
            type="date"
            value={form.startDate}
            onChange={(event) => setForm((prev) => ({ ...prev, startDate: event.target.value }))}
            size="small"
            slotProps={{ inputLabel: { shrink: true } }}
          />

          <TextField
            label="End Date"
            type="date"
            value={form.endDate}
            onChange={(event) => setForm((prev) => ({ ...prev, endDate: event.target.value }))}
            size="small"
            slotProps={{ inputLabel: { shrink: true } }}
          />

          <Button
            variant="contained"
            onClick={submitDelegation}
            disabled={delegationState.submitting}
          >
            Create
          </Button>
        </Stack>
      </Paper>

      <Paper sx={{ p: 2 }}>
        <Stack direction={{ xs: 'column', md: 'row' }} spacing={2}>
          <TextField
            label="Search"
            size="small"
            value={delegationState.search}
            onChange={(event) => dispatch(setDelegationsSearch(event.target.value))}
            fullWidth
          />
          <TextField
            label="Status"
            size="small"
            value={delegationState.status}
            onChange={(event) => dispatch(setDelegationsStatus(event.target.value))}
            select
            sx={{ minWidth: 220 }}
          >
            {STATUS_OPTIONS.map((status) => (
              <MenuItem key={status || 'all'} value={status}>
                {status || 'All statuses'}
              </MenuItem>
            ))}
          </TextField>
        </Stack>
      </Paper>

      <Paper sx={{ height: 560, p: 1 }}>
        <DataGrid
          rows={delegationState.data}
          columns={columns}
          getRowId={(row) => row.id}
          loading={delegationState.loading || delegationState.submitting}
          disableRowSelectionOnClick
          rowCount={delegationState.rowCount}
          pageSizeOptions={[10, 20, 50]}
          paginationMode="server"
          paginationModel={{ page: delegationState.page, pageSize: delegationState.pageSize }}
          onPaginationModelChange={updatePagination}
        />
      </Paper>
    </Stack>
  );
}
