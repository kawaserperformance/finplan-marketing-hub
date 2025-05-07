
import React from 'react';
import { ParametersProvider } from '@/contexts/ParametersContext';
import ParameterAnalyticsContent from '@/pages/Dashboard/ParameterAnalyticsContent';

const ParameterAnalytics: React.FC = () => {
  return (
    <ParametersProvider>
      <ParameterAnalyticsContent />
    </ParametersProvider>
  );
};

export default ParameterAnalytics;
