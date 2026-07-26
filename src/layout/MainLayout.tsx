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
                transition: (theme) =>
                  theme.transitions.create(['background-color', 'transform', 'color'], {
                    duration: theme.transitions.duration.shorter,
                  }),
                '&:hover': {
                  bgcolor: active ? 'primary.dark' : 'action.hover',
                  transform: 'translateX(4px)',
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
      <AppBar
        position="fixed"
        color="inherit"
        sx={{
          backdropFilter: 'blur(14px)',
          backgroundColor: 'rgba(255, 255, 255, 0.88)',
          transition: (theme) =>
            theme.transitions.create(['background-color', 'box-shadow'], {
              duration: theme.transitions.duration.shorter,
            }),
        }}
      >
        <Toolbar>
          <IconButton
            color="inherit"
            edge="start"
            onClick={() => dispatch(toggleSidebar())}
            sx={{
              transition: (theme) =>
                theme.transitions.create(['transform', 'background-color'], {
                  duration: theme.transitions.duration.shorter,
                }),
              '&:hover': {
                transform: 'translateY(-1px)',
              },
            }}
          >
            <MenuIcon />
          </IconButton>
          <Stack sx={{ ml: 1 }}>
            <Typography variant="h6">{APP_NAME}</Typography>
            <Typography variant="caption" color="text.secondary">
              {currentLabel}
            </Typography>
          </Stack>
          <Box sx={{ flexGrow: 1 }} />
          <Button
            color="inherit"
            startIcon={<LogoutIcon />}
            onClick={signOut}
            sx={{
              transition: (theme) =>
                theme.transitions.create(['transform', 'background-color'], {
                  duration: theme.transitions.duration.shorter,
                }),
              '&:hover': {
                transform: 'translateY(-1px)',
              },
            }}
          >
            Logout
          </Button>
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
              top: 64,
              height: 'calc(100% - 64px)',
              overflowX: 'hidden',
              borderRight: sidebarOpen ? undefined : 'none',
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
          p: { xs: 2, md: 3 },
          transition: (theme) =>
            theme.transitions.create(['padding'], {
              duration: theme.transitions.duration.shorter,
            }),
        }}
      >
        <Box key={location.pathname} className="page-shell">
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
}
