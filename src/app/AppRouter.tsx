import { lazy, Suspense } from 'react';
import { CircularProgress, Stack } from '@mui/material';
import { Navigate, Route, Routes } from 'react-router-dom';
import { ErrorBoundary } from '../components/error-boundary/ErrorBoundary';
import { MainLayout } from '../layout/MainLayout';
import { LoginPage } from '../pages/LoginPage';
import { NotFoundPage } from '../pages/NotFoundPage';
import { ProtectedRoute } from '../routes/ProtectedRoute';
import { UserRole } from '../types/auth';

const PurchaseOrdersPage = lazy(() =>
  import('../pages/PurchaseOrdersPage').then((module) => ({ default: module.PurchaseOrdersPage })),
);
const PurchaseOrderDetailsPage = lazy(() =>
  import('../pages/PurchaseOrderDetailsPage').then((module) => ({
    default: module.PurchaseOrderDetailsPage,
  })),
);
const DelegationPage = lazy(() =>
  import('../pages/DelegationPage').then((module) => ({ default: module.DelegationPage })),
);
const SettingsPage = lazy(() =>
  import('../pages/SettingsPage').then((module) => ({ default: module.SettingsPage })),
);

function RouteFallback() {
  return (
    <Stack sx={{ minHeight: 220, placeItems: 'center', display: 'grid' }}>
      <CircularProgress size={28} />
    </Stack>
  );
}

export function AppRouter() {
  return (
    <Routes>
      <Route
        path="/login"
        element={
          <ErrorBoundary>
            <LoginPage />
          </ErrorBoundary>
        }
      />
      <Route element={<ProtectedRoute />}>
        <Route element={<MainLayout />}>
          <Route
            path="/purchase-orders"
            element={
              <ErrorBoundary>
                <Suspense fallback={<RouteFallback />}>
                  <PurchaseOrdersPage />
                </Suspense>
              </ErrorBoundary>
            }
          />
          <Route
            path="/purchase-orders/:poId"
            element={
              <ErrorBoundary>
                <Suspense fallback={<RouteFallback />}>
                  <PurchaseOrderDetailsPage />
                </Suspense>
              </ErrorBoundary>
            }
          />
          <Route
            path="/delegation"
            element={
              <ProtectedRoute allowedRoles={[UserRole.ADMIN, UserRole.PROCUREMENT_SPECIALIST]} />
            }
          >
            <Route
              index
              element={
                <ErrorBoundary>
                  <Suspense fallback={<RouteFallback />}>
                    <DelegationPage />
                  </Suspense>
                </ErrorBoundary>
              }
            />
          </Route>
          <Route
            path="/settings"
            element={
              <ErrorBoundary>
                <Suspense fallback={<RouteFallback />}>
                  <SettingsPage />
                </Suspense>
              </ErrorBoundary>
            }
          />
        </Route>
      </Route>
      <Route path="/" element={<Navigate to="/purchase-orders" replace />} />
      <Route path="/home" element={<Navigate to="/purchase-orders" replace />} />
      <Route
        path="*"
        element={
          <ErrorBoundary>
            <NotFoundPage />
          </ErrorBoundary>
        }
      />
    </Routes>
  );
}
