
import { useState } from 'react';
import BusinessSelector from './BusinessSelector';
import { useBusinesses } from '@/hooks/useBusinesses';

interface MarketingBusinessSelectorProps {
  onBusinessChange: (businessId: string) => void;
}

const MarketingBusinessSelector = ({ onBusinessChange }: MarketingBusinessSelectorProps) => {
  const { businesses, loading, selectedBusinessId, setSelectedBusinessId } = useBusinesses();
  
  const handleBusinessChange = (businessId: string) => {
    setSelectedBusinessId(businessId);
    onBusinessChange(businessId);
  };
  
  return (
    <BusinessSelector 
      businesses={businesses} 
      selectedBusinessId={selectedBusinessId}
      onBusinessChange={handleBusinessChange}
    />
  );
};

export default MarketingBusinessSelector;
