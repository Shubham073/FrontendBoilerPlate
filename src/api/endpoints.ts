export const API_ENDPOINTS = {
  auth: {
    procurementLogin: '/auth/msal/login',
    supplierLogin: '/auth/supplier/login',
  },
  purchaseOrders: {
    list: '/po',
    byId: (poId: string) => `/po/${poId}`,
    actions: (poId: string) => `/po/${poId}/actions`,
  },
  delegations: {
    list: '/delegation',
    byId: (delegationId: string) => `/delegation/${delegationId}`,
  },
  admin: {
    users: '/admin/users',
  },
} as const;
