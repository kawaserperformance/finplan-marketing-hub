
import { combineReducers } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import settingsReducer from './slices/settingsSlice';
import businessReducer from './slices/businessSlice';
import financeReducer from './slices/financeSlice';
import marketReducer from './slices/marketSlice';
import marketingReducer from './slices/marketingSlice';
import parametersReducer from './slices/parametersSlice';
import breakEvenReducer from './slices/breakEvenSlice';

// الجذر المشترك للمخفضات 
const rootReducer = combineReducers({
  auth: authReducer,
  settings: settingsReducer,
  business: businessReducer,
  finance: financeReducer,
  market: marketReducer,
  marketing: marketingReducer,
  parameters: parametersReducer,
  breakEven: breakEvenReducer
});

export default rootReducer;

export type RootState = ReturnType<typeof rootReducer>;
