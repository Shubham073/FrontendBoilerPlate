import { useState } from 'react';
import { Box, Divider, IconButton, Paper, Stack, TextField, Tooltip } from '@mui/material';
import {
  DataGrid,
  GridToolbarColumnsButton,
  GridToolbarDensitySelector,
  GridToolbarExport,
  GridToolbarFilterButton,
  type GridColDef,
  type GridFilterModel,
} from '@mui/x-data-grid';
import SearchIcon from '@mui/icons-material/Search';
import ClearIcon from '@mui/icons-material/Clear';
import type { PurchaseOrderLineItem } from '../../types/purchaseOrder';

interface LineItemsTabProps {
  rows: PurchaseOrderLineItem[];
  currency: string;
}

const makeColumns = (currency: string): GridColDef<PurchaseOrderLineItem>[] => [
  { field: 'line_number', headerName: 'Line', width: 90 },
  { field: 'material_code', headerName: 'Material', minWidth: 170, flex: 0.8 },
  { field: 'description', headerName: 'Description', minWidth: 260, flex: 1.4 },
  { field: 'quantity', headerName: 'Qty', width: 90 },
  {
    field: 'unit_price',
    headerName: 'Unit Price',
    width: 130,
    valueFormatter: (value) =>
      typeof value === 'number'
        ? new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(value)
        : '-',
  },
  {
    field: 'net_value',
    headerName: 'Net Value',
    width: 130,
    valueFormatter: (value) =>
      typeof value === 'number'
        ? new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(value)
        : '-',
  },
  { field: 'line_status', headerName: 'Line Status', minWidth: 130, flex: 0.7 },
];

export function LineItemsTab({ rows, currency }: LineItemsTabProps) {
  const [showSearch, setShowSearch] = useState(false);
  const [quickFilterInput, setQuickFilterInput] = useState('');
  const [filterModel, setFilterModel] = useState<GridFilterModel>({
    items: [],
    quickFilterValues: [],
  });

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
        <Tooltip title={showSearch ? 'Hide search' : 'Search'}>
          <IconButton size="small" onClick={() => setShowSearch((prev) => !prev)}>
            <SearchIcon fontSize="small" />
          </IconButton>
        </Tooltip>
        <Box
          sx={{
            width: showSearch ? 220 : 0,
            opacity: showSearch ? 1 : 0,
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
    <Paper
      sx={{ p: 0, height: 520, border: '1.5px solid #CFCFCF', borderRadius: 0, boxShadow: 'none' }}
    >
      <DataGrid
        rows={rows}
        columns={makeColumns(currency)}
        getRowId={(row) => row.id}
        disableRowSelectionOnClick
        rowHeight={35}
        columnHeaderHeight={40}
        pageSizeOptions={[10, 20, 50]}
        filterModel={filterModel}
        onFilterModelChange={setFilterModel}
        slots={{ toolbar: gridToolbar }}
        initialState={{
          pagination: {
            paginationModel: { pageSize: 10, page: 0 },
          },
        }}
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
    </Paper>
  );
}
