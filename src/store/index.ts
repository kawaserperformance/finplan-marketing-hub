
import { configureStore } from '@reduxjs/toolkit';
import businessReducer from './slices/businessSlice';
import marketingReducer from './slices/marketingSlice';
import financeReducer from './slices/financeSlice';
import syncReducer from './slices/syncSlice';

export const store = configureStore({
  reducer: {
    business: businessReducer,
    marketing: marketingReducer,
    finance: financeReducer,
    sync: syncReducer
  },
});

// استخراج أنواع RootState و AppDispatch من المتجر
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
