
import React from 'react';
import { LoadingContainer } from '@/components/shared/LoadingStates';

const FinancialLoadingSpinner = () => {
  return <LoadingContainer loading={true} loadingText="جاري تحميل البيانات المالية..." />;
};

export default FinancialLoadingSpinner;
