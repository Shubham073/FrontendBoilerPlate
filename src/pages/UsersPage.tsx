import { useEffect } from 'react';
import { Alert, Chip, Link, Paper, Stack, Typography } from '@mui/material';
import { DataGrid, type GridColDef } from '@mui/x-data-grid';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { fetchUsers } from '../store/thunks/usersThunks';
import { formatWebsiteUrl, initials } from '../utils/formatters';
import type { User } from '../types/user';

const columns: GridColDef<User>[] = [
  {
    field: 'name',
    headerName: 'Name',
    flex: 1,
    minWidth: 200,
    renderCell: (params) => (
      <Stack direction="row" spacing={1} sx={{ pt: 0.5, alignItems: 'center' }}>
        <Chip size="small" label={initials(params.row.name)} color="primary" />
        <span>{params.row.name}</span>
      </Stack>
    ),
  },
  { field: 'email', headerName: 'Email', flex: 1, minWidth: 240 },
  { field: 'phone', headerName: 'Phone', flex: 1, minWidth: 190 },
  {
    field: 'website',
    headerName: 'Website',
    flex: 1,
    minWidth: 180,
    renderCell: (params) => (
      <Link href={formatWebsiteUrl(params.row.website)} target="_blank" rel="noreferrer">
        {params.row.website}
      </Link>
    ),
  },
];

export function UsersPage() {
  const dispatch = useAppDispatch();
  const { data, loading, error } = useAppSelector((state) => state.users);

  useEffect(() => {
    if (data.length === 0) {
      void dispatch(fetchUsers());
    }
  }, [data.length, dispatch]);

  return (
    <Stack spacing={2}>
      <Typography variant="h4">Users</Typography>
      {error ? <Alert severity="error">{error}</Alert> : null}
      <Paper sx={{ height: 520, p: 1 }}>
        <DataGrid
          rows={data}
          columns={columns}
          getRowId={(row) => row.id}
          loading={loading}
          disableRowSelectionOnClick
          pageSizeOptions={[5, 10]}
          initialState={{
            pagination: {
              paginationModel: { pageSize: 10, page: 0 },
            },
          }}
        />
      </Paper>
    </Stack>
  );
}
