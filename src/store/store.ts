import { configureStore } from '@reduxjs/toolkit';
import { authReducer } from './slices/authSlice';
import { delegationsReducer } from './slices/delegationsSlice';
import { purchaseOrdersReducer } from './slices/purchaseOrdersSlice';
import { uiReducer } from './slices/uiSlice';
import { usersReducer } from './slices/usersSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    purchaseOrders: purchaseOrdersReducer,
    delegations: delegationsReducer,
    ui: uiReducer,
    users: usersReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
