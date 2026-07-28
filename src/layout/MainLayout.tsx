import { useMemo, useState } from 'react';
import {
  AppBar,
  Avatar,
  Box,
  CssBaseline,
  Drawer,
  Chip,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Menu,
  MenuItem,
  Stack,
  Toolbar,
  Tooltip,
  Typography,
  useMediaQuery,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import LogoutIcon from '@mui/icons-material/Logout';
import SettingsOutlinedIcon from '@mui/icons-material/SettingsOutlined';
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useTheme } from '@mui/material/styles';
import { navItems } from '../routes/routeConfig';
import { SIDEBAR_WIDTH } from '../utils/constants';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { logout } from '../store/slices/authSlice';
import { setSidebarOpen, toggleSidebar } from '../store/slices/uiSlice';

export function MainLayout() {
  const dispatch = useAppDispatch();
  const location = useLocation();
  const navigate = useNavigate();
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up('md'));
  const sidebarOpen = useAppSelector((state) => state.ui.sidebarOpen);
  const role = useAppSelector((state) => state.auth.role);
  const displayName = useAppSelector((state) => state.auth.displayName);
  const userId = useAppSelector((state) => state.auth.userId);
  const [accountAnchor, setAccountAnchor] = useState<HTMLElement | null>(null);

  const visibleNavItems = useMemo(
    () =>
      navItems.filter(
        (item) => !item.allowedRoles || (role ? item.allowedRoles.includes(role) : false),
      ),
    [role],
  );

  const closeSidebar = () => dispatch(setSidebarOpen(false));

  const signOut = () => {
    dispatch(logout());
    navigate('/login', { replace: true });
  };

  const roleLabel =
    role === 'ADMIN' ? 'Admin' : role === 'SUPPLIER' ? 'Supplier' : 'Procurement Specialist';

  const portalLabel =
    role === 'ADMIN'
      ? 'Admin Portal'
      : role === 'SUPPLIER'
        ? 'Supplier Collaboration'
        : 'Procurement Cockpit';

  const drawerContent = (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        bgcolor: 'background.paper',
        color: 'text.primary',
        borderRight: '1px solid',
        borderColor: 'divider',
        mt: isDesktop ? '5rem' : 0,
        height: '100%',
      }}
    >
      <Toolbar
        sx={{
          px: 0,
          py: 0,
          minHeight: 88,
          bgcolor: 'background.default',
          alignItems: 'center',
          justifyContent: 'center',
          width: '100%',
        }}
      >
        <Box
          component="img"
          src="/fls_logo.png"
          alt="App logo"
          sx={{ width: '100%', height: 50, objectFit: 'contain' }}
        />
      </Toolbar>
      <List sx={{ p: 0 }}>
        {visibleNavItems.map((item) => {
          const active =
            location.pathname === item.path ||
            (item.path !== '/' && location.pathname.startsWith(`${item.path}/`));

          return (
            <ListItem key={item.path} disablePadding>
              <ListItemButton
                component={NavLink}
                to={item.path}
                onClick={!isDesktop ? closeSidebar : undefined}
                sx={{
                  justifyContent: 'initial',
                  px: 2.5,
                  borderRadius: 0,
                  color: 'text.primary',
                  '&.Mui-selected': {
                    backgroundColor: theme.palette.secondary.light,
                    color: theme.palette.text.primary,
                    '& .MuiListItemIcon-root': {
                      color: theme.palette.text.primary,
                    },
                  },
                  '&.Mui-selected:hover': {
                    backgroundColor: theme.palette.secondary.main,
                    color: theme.palette.primary.contrastText,
                  },
                  '&:hover': {
                    backgroundColor: theme.palette.action.hover,
                  },
                }}
                selected={active}
              >
                <ListItemIcon
                  sx={{
                    minWidth: 0,
                    mr: 3,
                    justifyContent: 'center',
                    color: theme.palette.primary.main,
                  }}
                >
                  {item.icon}
                </ListItemIcon>
                <ListItemText primary={item.label} />
              </ListItemButton>
            </ListItem>
          );
        })}
      </List>
    </Box>
  );

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', bgcolor: 'background.default' }}>
      <CssBaseline />
      <AppBar
        position="fixed"
        color="primary"
        sx={{
          zIndex: (theme) => theme.zIndex.drawer + 1,
        }}
      >
        <Toolbar>
          <IconButton
            color="inherit"
            edge="start"
            onClick={() => dispatch(toggleSidebar())}
            sx={{ mr: 2 }}
          >
            <MenuIcon />
          </IconButton>

          <Box sx={{ flexGrow: 1, display: 'flex', alignItems: 'center', gap: 1 }}>
            <Typography sx={{ fontSize: '1.25rem', fontWeight: 400, color: '#fff' }}>
              {portalLabel}
            </Typography>
          </Box>

          <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
            <Chip
              label={roleLabel}
              color={role === 'ADMIN' ? 'error' : role === 'SUPPLIER' ? 'secondary' : 'primary'}
              size="small"
              sx={{ display: { xs: 'none', sm: 'flex' } }}
            />

            <Tooltip title="Account settings">
              <IconButton onClick={(event) => setAccountAnchor(event.currentTarget)} sx={{ p: 0 }}>
                <Avatar sx={{ width: 36, height: 36, bgcolor: 'secondary.main' }}>
                  {(displayName || 'U').charAt(0).toUpperCase()}
                </Avatar>
              </IconButton>
            </Tooltip>
          </Stack>

          <Menu
            anchorEl={accountAnchor}
            open={Boolean(accountAnchor)}
            onClose={() => setAccountAnchor(null)}
            transformOrigin={{ horizontal: 'right', vertical: 'top' }}
            anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
          >
            <MenuItem disabled>
              <Typography variant="body2" sx={{ fontWeight: 700 }}>
                {displayName || '-'}
              </Typography>
            </MenuItem>
            <MenuItem disabled>
              <Typography variant="caption" color="text.secondary">
                {userId || '-'}
              </Typography>
            </MenuItem>
            <MenuItem
              onClick={() => {
                setAccountAnchor(null);
                navigate('/settings');
              }}
            >
              <ListItemIcon>
                <SettingsOutlinedIcon fontSize="small" />
              </ListItemIcon>
              Settings
            </MenuItem>
            <MenuItem
              onClick={() => {
                setAccountAnchor(null);
                signOut();
              }}
            >
              <ListItemIcon>
                <LogoutIcon fontSize="small" />
              </ListItemIcon>
              Logout
            </MenuItem>
          </Menu>
        </Toolbar>
      </AppBar>

      {isDesktop ? (
        <Drawer
          variant="permanent"
          open
          sx={{
            width: sidebarOpen ? SIDEBAR_WIDTH : 0,
            flexShrink: 0,
            transition: (theme) =>
              theme.transitions.create('width', {
                duration: theme.transitions.duration.standard,
                easing: theme.transitions.easing.easeInOut,
              }),
            '& .MuiDrawer-paper': {
              width: sidebarOpen ? SIDEBAR_WIDTH : 0,
              boxSizing: 'border-box',
              top: 0,
              height: '100%',
              overflowX: 'hidden',
              borderRight: '1px solid',
              borderColor: 'divider',
              transition: (theme) =>
                theme.transitions.create(['width', 'box-shadow'], {
                  duration: theme.transitions.duration.standard,
                  easing: theme.transitions.easing.easeInOut,
                }),
            },
          }}
        >
          <Box
            sx={{
              opacity: sidebarOpen ? 1 : 0,
              transform: sidebarOpen ? 'translateX(0)' : 'translateX(-12px)',
              transition: (theme) =>
                theme.transitions.create(['opacity', 'transform'], {
                  duration: theme.transitions.duration.shorter,
                  easing: theme.transitions.easing.easeOut,
                }),
              pointerEvents: sidebarOpen ? 'auto' : 'none',
            }}
          >
            {drawerContent}
          </Box>
        </Drawer>
      ) : null}

      {!isDesktop ? (
        <Drawer
          variant="temporary"
          open={sidebarOpen}
          onClose={closeSidebar}
          ModalProps={{ keepMounted: true }}
          sx={{
            '& .MuiDrawer-paper': {
              width: SIDEBAR_WIDTH,
              boxSizing: 'border-box',
            },
          }}
        >
          {drawerContent}
        </Drawer>
      ) : null}

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          minWidth: 0,
          mt: 8,
          p: 0,
          width: { sm: sidebarOpen ? `calc(100% - ${SIDEBAR_WIDTH}px)` : '100%' },
          transition: (theme) =>
            theme.transitions.create(['padding', 'width'], {
              duration: theme.transitions.duration.shorter,
            }),
        }}
      >
        <Box
          key={location.pathname}
          className="page-shell"
          sx={{ px: { xs: 2, sm: '15px' }, py: { xs: 2, sm: '15px' } }}
        >
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
}
