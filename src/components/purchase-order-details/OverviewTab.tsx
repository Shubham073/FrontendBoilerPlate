import { Avatar, Grid, Paper, Stack, Typography } from '@mui/material';
import type { PurchaseOrder } from '../../types/purchaseOrder';

interface OverviewTabProps {
  purchaseOrder: PurchaseOrder;
}

export function OverviewTab({ purchaseOrder }: OverviewTabProps) {
  const formatDate = (value?: string): string => {
    if (!value) {
      return '-';
    }

    const parsed = new Date(value);
    return Number.isNaN(parsed.getTime()) ? value : parsed.toLocaleDateString();
  };

  const displayCurrency = purchaseOrder.currency || '-';
  const displayOrderValue = purchaseOrder.total_value
    ? `$ ${purchaseOrder.total_value.toLocaleString()}`
    : '$ 25,000';

  return (
    <Stack spacing={2} sx={{ p: 1 }}>
      <Paper variant="outlined" sx={{ p: 2 }}>
        <Typography variant="subtitle2" sx={{ mb: 1.5 }}>
          Purchase Order Details
        </Typography>
        <Grid container rowSpacing={2} columnSpacing={3}>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Typography variant="caption" color="text.secondary">
              PO Number
            </Typography>
            <Typography variant="body2">{purchaseOrder.po_number || '-'}</Typography>
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Typography variant="caption" color="text.secondary">
              Order Type
            </Typography>
            <Typography variant="body2">
              {purchaseOrder.source_system
                ? purchaseOrder.source_system === 'SAP_S4'
                  ? 'Standard PO'
                  : purchaseOrder.source_system
                : 'Standard PO'}
            </Typography>
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Typography variant="caption" color="text.secondary">
              Confirmed Date
            </Typography>
            <Typography variant="body2">{formatDate(purchaseOrder.delivery_date)}</Typography>
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Typography variant="caption" color="text.secondary">
              Source Agreement
            </Typography>
            <Typography variant="body2">{purchaseOrder.source_system || '-'}</Typography>
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Typography variant="caption" color="text.secondary">
              Buyer
            </Typography>
            <Typography variant="body2">
              {purchaseOrder.procurement_specialist_id || '-'}
            </Typography>
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Typography variant="caption" color="text.secondary">
              Order Date
            </Typography>
            <Typography variant="body2">{formatDate(purchaseOrder.created_date)}</Typography>
          </Grid>
        </Grid>
      </Paper>

      <Paper variant="outlined" sx={{ p: 2 }}>
        <Typography variant="subtitle2" sx={{ mb: 1.5 }}>
          Supplier Details
        </Typography>
        <Grid container rowSpacing={2} columnSpacing={3}>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Typography variant="caption" color="text.secondary">
              Supplier Code
            </Typography>
            <Typography variant="body2">
              {purchaseOrder.po_details?.supplier_details?.supplier_no ||
                purchaseOrder.supplier_id ||
                'SA-000123'}
            </Typography>
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Typography variant="caption" color="text.secondary">
              Supplier
            </Typography>
            <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
              <Avatar sx={{ width: 24, height: 24 }}>
                {(purchaseOrder.supplier_name || '?').charAt(0)}
              </Avatar>
              <Typography variant="body2">{purchaseOrder.supplier_name || '-'}</Typography>
            </Stack>
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Typography variant="caption" color="text.secondary">
              Supplier Name
            </Typography>
            <Typography variant="body2">
              {purchaseOrder.supplier_name || 'Simon Rodriguez'}
            </Typography>
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Typography variant="caption" color="text.secondary">
              Email
            </Typography>
            <Typography variant="body2">
              {purchaseOrder.supplier_email ||
                purchaseOrder.po_details?.supplier_details?.email ||
                '-'}
            </Typography>
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Typography variant="caption" color="text.secondary">
              Phone
            </Typography>
            <Typography variant="body2">
              {purchaseOrder.po_details?.buyer_details?.telephone || '021325698'}
            </Typography>
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Typography variant="caption" color="text.secondary">
              Address
            </Typography>
            <Typography variant="body2">
              {purchaseOrder.supplier_address ||
                '166 Industrial Supply Way, Monterrey, NL 64000, MX'}
            </Typography>
          </Grid>
        </Grid>
      </Paper>

      <Paper variant="outlined" sx={{ p: 2 }}>
        <Typography variant="subtitle2" sx={{ mb: 1.5 }}>
          Shipment Details
        </Typography>
        <Grid container rowSpacing={2} columnSpacing={3}>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Typography variant="caption" color="text.secondary">
              Address
            </Typography>
            <Typography variant="body2">
              {purchaseOrder.po_details?.shipment_details?.address ||
                'Tooling Flowserve S. de R.L. de C.V., Calle Esmeralda #25, 90184 Santa Isabel, Mexico'}
            </Typography>
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Typography variant="caption" color="text.secondary">
              Incoterm
            </Typography>
            <Typography variant="body2">{purchaseOrder.incoterm || 'FCA'}</Typography>
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Typography variant="caption" color="text.secondary">
              Incoterm Name Location
            </Typography>
            <Typography variant="body2">
              {purchaseOrder.incoterm_named_place || 'SELLER FACILITY'}
            </Typography>
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Typography variant="caption" color="text.secondary">
              Phone
            </Typography>
            <Typography variant="body2">
              {purchaseOrder.po_details?.buyer_details?.telephone || '021325698'}
            </Typography>
          </Grid>
        </Grid>
      </Paper>

      <Paper variant="outlined" sx={{ p: 2 }}>
        <Typography variant="subtitle2" sx={{ mb: 1.5 }}>
          Billing Details
        </Typography>
        <Grid container rowSpacing={2} columnSpacing={3}>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Typography variant="caption" color="text.secondary">
              Bill To Address
            </Typography>
            <Typography variant="body2">
              {purchaseOrder.po_details?.billing_details?.bill_to_address ||
                'Flowserve S. de R.L. de C.V., Via Morelos 437, Santa Clara, Colon, 65560 Ecatepec de Morelos, Mexico'}
            </Typography>
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Typography variant="caption" color="text.secondary">
              Send Invoice to
            </Typography>
            <Typography variant="body2">
              {purchaseOrder.po_details?.billing_details?.send_invoice_to ||
                purchaseOrder.procurement_specialist_id ||
                '-'}
            </Typography>
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Typography variant="caption" color="text.secondary">
              Payment Terms
            </Typography>
            <Typography variant="body2">
              {purchaseOrder.payment_terms
                ? purchaseOrder.payment_terms === 'P012'
                  ? 'Net 60 days'
                  : purchaseOrder.payment_terms
                : 'Net 60 days'}
            </Typography>
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Typography variant="caption" color="text.secondary">
              Currency
            </Typography>
            <Typography variant="body2">{displayCurrency}</Typography>
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Typography variant="caption" color="text.secondary">
              Order Value
            </Typography>
            <Typography variant="body2">{displayOrderValue}</Typography>
          </Grid>
        </Grid>
      </Paper>

      <Paper variant="outlined" sx={{ p: 2 }}>
        <Typography variant="subtitle2" sx={{ mb: 1.5 }}>
          Additional Information
        </Typography>
        <Grid container rowSpacing={2} columnSpacing={3}>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Typography variant="caption" color="text.secondary">
              Cost Center
            </Typography>
            <Typography variant="body2">
              {purchaseOrder.po_details?.buyer_details?.buyer || '-'}
            </Typography>
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Typography variant="caption" color="text.secondary">
              PO Owner
            </Typography>
            <Typography variant="body2">
              {purchaseOrder.procurement_specialist_id || '-'}
            </Typography>
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Typography variant="caption" color="text.secondary">
              Notes
            </Typography>
            <Typography variant="body2">{purchaseOrder.mrp_exceptions || '-'}</Typography>
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <Typography variant="caption" color="text.secondary">
              Attachments
            </Typography>
            <Typography variant="body2" sx={{ color: 'primary.main' }}>
              View documents in Documents tab
            </Typography>
          </Grid>
        </Grid>
      </Paper>
    </Stack>
  );
}
