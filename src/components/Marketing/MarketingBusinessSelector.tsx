
import { useState } from 'react';
import BusinessSelector from './BusinessSelector';
import { useBusinesses } from '@/hooks/useBusinesses';

interface MarketingBusinessSelectorProps {
  onBusinessChange: (businessId: string) => void;
  titleText?: string;
  descriptionText?: string;
}

const MarketingBusinessSelector = ({ 
  onBusinessChange,
  titleText,
  descriptionText
}: MarketingBusinessSelectorProps) => {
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
      titleText={titleText}
      descriptionText={descriptionText}
    />
  );
};

export default MarketingBusinessSelector;
