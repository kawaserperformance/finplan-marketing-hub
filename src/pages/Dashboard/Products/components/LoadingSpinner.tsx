
import React from 'react';

const LoadingSpinner: React.FC = () => {
  return (
    <div className="flex justify-center py-6">
      <div className="animate-pulse-brand rounded-full h-8 w-8 border-t-2 border-b-2 border-primary"></div>
    </div>
  );
};

export default LoadingSpinner;
