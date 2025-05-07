
import React from 'react';
import { ParametersProvider } from '@/contexts/ParametersContext';
import ParametersContent from '@/components/Parameters/layout/ParametersContent';

const Parameters: React.FC = () => {
  return (
    <ParametersProvider>
      <ParametersContent />
    </ParametersProvider>
  );
};

export default Parameters;
