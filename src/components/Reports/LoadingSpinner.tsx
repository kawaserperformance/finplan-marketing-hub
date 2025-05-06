
import React from 'react';
import LoadingSpinner from '@/components/shared/LoadingSpinner';
import { LoadingContainer } from '@/components/shared/LoadingStates';

const ReportsLoadingSpinner = () => {
  return <LoadingContainer loading={true} loadingText="جاري تحميل التقارير..." />;
};

export default ReportsLoadingSpinner;
