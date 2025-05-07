
import React from 'react';
import { BreakEvenProvider } from '@/contexts/BreakEvenContext';
import BreakEvenAnalysisContent from '@/pages/Dashboard/BreakEvenAnalysisContent';

const BreakEvenAnalysis: React.FC = () => {
  return (
    <BreakEvenProvider>
      <BreakEvenAnalysisContent />
    </BreakEvenProvider>
  );
};

export default BreakEvenAnalysis;
