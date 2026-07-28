import type { ReactNode } from 'react';
import ReceiptLongOutlinedIcon from '@mui/icons-material/ReceiptLongOutlined';
import SwapHorizOutlinedIcon from '@mui/icons-material/SwapHorizOutlined';
import SettingsOutlinedIcon from '@mui/icons-material/SettingsOutlined';
import { UserRole } from '../types/auth';

export interface NavItem {
  label: string;
  path: string;
  icon: ReactNode;
  allowedRoles?: UserRole[];
}

export const navItems: NavItem[] = [
  {
    label: 'PO Listing',
    path: '/purchase-orders',
    icon: <ReceiptLongOutlinedIcon fontSize="small" />,
  },
  {
    label: 'Delegation',
    path: '/delegation',
    icon: <SwapHorizOutlinedIcon fontSize="small" />,
    allowedRoles: [UserRole.ADMIN, UserRole.PROCUREMENT_SPECIALIST],
  },
  { label: 'Settings', path: '/settings', icon: <SettingsOutlinedIcon fontSize="small" /> },
];
