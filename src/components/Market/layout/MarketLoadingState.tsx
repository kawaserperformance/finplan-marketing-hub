
import React from "react";
import { LoadingContainer } from '@/components/shared/LoadingStates';

const MarketLoadingState = ({ children, loading, loadingText = "جاري تحميل بيانات السوق..." }) => (
  <LoadingContainer loading={loading} loadingText={loadingText}>
    {children}
  </LoadingContainer>
);

export default MarketLoadingState;
