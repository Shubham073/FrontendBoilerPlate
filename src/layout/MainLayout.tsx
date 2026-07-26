import { useMemo } from 'react';
import {
  AppBar,
  Box,
  Button,
  CssBaseline,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Stack,
  Toolbar,
  Typography,
  useMediaQuery,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import LogoutIcon from '@mui/icons-material/Logout';
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useTheme } from '@mui/material/styles';
import { navItems } from '../routes/routeConfig';
import { APP_NAME, SIDEBAR_WIDTH } from '../utils/constants';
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

  const currentLabel = useMemo(() => {
    const active = navItems.find((item) => item.path === location.pathname);
    return active?.label ?? 'Workspace';
  }, [location.pathname]);

  const closeSidebar = () => dispatch(setSidebarOpen(false));

  const signOut = () => {
    dispatch(logout());
    navigate('/login', { replace: true });
  };

  const drawerContent = (
    <Box sx={{ height: '100%', p: 2 }}>
      <Typography variant="h6" sx={{ mb: 2 }}>
        Navigation
      </Typography>
      <List>
        {navItems.map((item) => {
          const active = location.pathname === item.path;

          return (
            <ListItemButton
              key={item.path}
              component={NavLink}
              to={item.path}
              onClick={!isDesktop ? closeSidebar : undefined}
              sx={{
                mb: 0.5,
                borderRadius: 2,
                bgcolor: active ? 'primary.main' : 'transparent',
                color: active ? 'primary.contrastText' : 'text.primary',
                '&:hover': {
                  bgcolor: active ? 'primary.dark' : 'action.hover',
                },
              }}
            >
              <ListItemIcon sx={{ color: 'inherit', minWidth: 36 }}>{item.icon}</ListItemIcon>
              <ListItemText primary={item.label} />
            </ListItemButton>
          );
        })}
      </List>
    </Box>
  );

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', bgcolor: 'background.default' }}>
      <CssBaseline />
      <AppBar position="fixed" color="inherit">
        <Toolbar>
          <IconButton color="inherit" edge="start" onClick={() => dispatch(toggleSidebar())}>
            <MenuIcon />
          </IconButton>
          <Stack sx={{ ml: 1 }}>
            <Typography variant="h6">{APP_NAME}</Typography>
            <Typography variant="caption" color="text.secondary">
              {currentLabel}
            </Typography>
          </Stack>
          <Box sx={{ flexGrow: 1 }} />
          <Button color="inherit" startIcon={<LogoutIcon />} onClick={signOut}>
            Logout
          </Button>
        </Toolbar>
      </AppBar>

      {isDesktop && sidebarOpen ? (
        <Drawer
          variant="permanent"
          open
          sx={{
            width: SIDEBAR_WIDTH,
            flexShrink: 0,
            '& .MuiDrawer-paper': {
              width: SIDEBAR_WIDTH,
              boxSizing: 'border-box',
              top: 64,
              height: 'calc(100% - 64px)',
            },
          }}
        >
          {drawerContent}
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
          mt: 8,
          p: { xs: 2, md: 3 },
          ml: isDesktop && sidebarOpen ? `${SIDEBAR_WIDTH}px` : 0,
          transition: 'margin-left 180ms ease',
        }}
      >
        <Outlet />
      </Box>
    </Box>
  );
}
