
import { combineReducers } from '@reduxjs/toolkit';
import businessReducer from './slices/businessSlice';
import financeReducer from './slices/financeSlice';
import marketingReducer from './slices/marketingSlice';
import breakEvenReducer from './slices/breakEvenSlice';
import productsReducer from './slices/productsSlice';
import syncReducer from './slices/syncSlice';

// الجذر المشترك للمخفضات 
const rootReducer = combineReducers({
  business: businessReducer,
  finance: financeReducer,
  marketing: marketingReducer,
  breakEven: breakEvenReducer,
  products: productsReducer,
  sync: syncReducer
});

export default rootReducer;

export type RootState = ReturnType<typeof rootReducer>;
