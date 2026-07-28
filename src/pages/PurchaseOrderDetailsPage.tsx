import { useEffect, useState } from 'react';
import {
  Alert,
  Box,
  Chip,
  CircularProgress,
  Paper,
  Stack,
  Tab,
  Tabs,
  Typography,
} from '@mui/material';
import { useNavigate, useParams } from 'react-router-dom';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ViewListIcon from '@mui/icons-material/ViewList';
import { clearSelectedPurchaseOrder } from '../store/slices/purchaseOrdersSlice';
import { fetchPurchaseOrderById } from '../store/thunks/purchaseOrdersThunks';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { OverviewTab } from '../components/purchase-order-details/OverviewTab';
import { LineItemsTab } from '../components/purchase-order-details/LineItemsTab';
import { HistoryTab } from '../components/purchase-order-details/HistoryTab';

export function PurchaseOrderDetailsPage() {
  const navigate = useNavigate();
  const { poId } = useParams<{ poId: string }>();
  const dispatch = useAppDispatch();
  const { selected, detailsLoading, error } = useAppSelector((state) => state.purchaseOrders);
  const [tab, setTab] = useState(0);

  useEffect(() => {
    if (poId) {
      void dispatch(fetchPurchaseOrderById(poId));
    }

    return () => {
      dispatch(clearSelectedPurchaseOrder());
    };
  }, [dispatch, poId]);

  if (detailsLoading) {
    return (
      <Box sx={{ display: 'grid', placeItems: 'center', minHeight: 300 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return <Alert severity="error">{error}</Alert>;
  }

  if (!selected) {
    return <Alert severity="info">Purchase order was not found.</Alert>;
  }

  return (
    <Stack spacing={2}>
      <Paper sx={{ p: 2 }}>
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={1.5}
          sx={{ justifyContent: 'space-between' }}
        >
          <Stack spacing={1}>
            <Typography
              component="button"
              onClick={() => navigate('/purchase-orders')}
              style={{
                border: 0,
                background: 'transparent',
                cursor: 'pointer',
                padding: 0,
                textAlign: 'left',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
              }}
            >
              <ArrowBackIcon fontSize="small" /> Back to PO listing
            </Typography>
            <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
              <Box
                sx={{
                  width: 32,
                  height: 32,
                  borderRadius: '50%',
                  backgroundColor: '#5E7DA5',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <ViewListIcon sx={{ color: '#fff', fontSize: 18 }} />
              </Box>
              <Typography
                variant="h4"
                sx={{ fontWeight: 500, color: '#0b5394', fontSize: 24, lineHeight: 1.1 }}
              >
                {selected.po_number}
              </Typography>
            </Stack>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
              <Typography variant="body2">{selected.supplier_name}</Typography>
              <Typography variant="body2">{selected.source_system || '-'}</Typography>
              <Chip
                label={selected.status || 'PENDING'}
                size="small"
                variant="outlined"
                color="warning"
                sx={{ borderRadius: 4, width: 'fit-content' }}
              />
            </Stack>
          </Stack>
          <Stack spacing={0.5} sx={{ alignItems: { sm: 'flex-end' } }}>
            <Typography color="text.secondary">
              {selected.created_date ? new Date(selected.created_date).toLocaleDateString() : '-'}
            </Typography>
            <Typography variant="body2">By {selected.last_modified_by || '-'}</Typography>
          </Stack>
        </Stack>
      </Paper>

      <Paper sx={{ p: 0, border: '1.5px solid #CFCFCF', borderRadius: 0, boxShadow: 'none' }}>
        <Tabs
          value={tab}
          onChange={(_, value) => setTab(value)}
          sx={{
            minHeight: 40,
            '& .MuiTab-root': {
              minHeight: 40,
              textTransform: 'none',
              fontWeight: 600,
              px: 2,
            },
            '& .MuiTabs-indicator': {
              height: 2,
            },
          }}
        >
          <Tab label="Overview" />
          <Tab label="Line Items" />
          <Tab label="History" />
        </Tabs>
      </Paper>

      {tab === 0 ? <OverviewTab purchaseOrder={selected} /> : null}
      {tab === 1 ? <LineItemsTab rows={selected.line_items} currency={selected.currency} /> : null}
      {tab === 2 ? <HistoryTab rows={selected.status_history ?? []} /> : null}
    </Stack>
  );
}
