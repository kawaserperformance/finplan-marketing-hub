
import React from 'react';
import LoadingSpinner from '@/components/shared/LoadingSpinner';

const FinancialLoadingSpinner = () => {
  return (
    <div className="flex items-center justify-center h-64">
      <LoadingSpinner size="large" />
    </div>
  );
};

export default FinancialLoadingSpinner;
