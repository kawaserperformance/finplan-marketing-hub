
import React from 'react';
import { LoadingContainer } from '@/components/shared/LoadingStates';

const MarketingLoading = () => {
  return <LoadingContainer loading={true} loadingText="جاري تحميل بيانات التسويق..." />;
};

export default MarketingLoading;
