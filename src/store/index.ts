
import { configureStore } from '@reduxjs/toolkit';
import financeReducer from './slices/financeSlice';
import businessReducer from './slices/businessSlice';
import marketingReducer from './slices/marketingSlice';
import syncReducer from './slices/syncSlice';
import productsReducer from './slices/productsSlice';
import breakEvenReducer from './slices/breakEvenSlice';

export const store = configureStore({
  reducer: {
    finance: financeReducer,
    business: businessReducer,
    marketing: marketingReducer,
    sync: syncReducer,
    products: productsReducer,
    breakEven: breakEvenReducer,
  },
  // إضافة middleware إذا لزم الأمر
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
