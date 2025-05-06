
import { useState } from 'react';
import MarketingPageHeader from '@/components/Marketing/MarketingPageHeader';
import MarketingBusinessSelector from '@/components/Marketing/MarketingBusinessSelector';
import MarketingContent from '@/components/Marketing/MarketingContent';
import MarketingEmptyState from '@/components/Marketing/MarketingEmptyState';
import { useBusinesses } from '@/hooks/useBusinesses';
import MarketingLoading from '@/components/Marketing/MarketingLoading';

const Marketing = () => {
  const { businesses, loading: loadingBusinesses, selectedBusinessId, setSelectedBusinessId } = useBusinesses();
  
  const handleBusinessChange = (businessId: string) => {
    setSelectedBusinessId(businessId);
  };

  if (loadingBusinesses) {
    return <MarketingLoading />;
  }

  return (
    <div className="space-y-6">
      <MarketingPageHeader />

      {businesses.length === 0 ? (
        <MarketingEmptyState />
      ) : (
        <>
          <MarketingBusinessSelector 
            onBusinessChange={handleBusinessChange}
            titleText="اختر النشاط التجاري"
            descriptionText="اختر النشاط التجاري لعرض وإدارة استراتيجية التسويق"  
          />
          
          {selectedBusinessId && (
            <MarketingContent selectedBusinessId={selectedBusinessId} />
          )}
        </>
      )}
    </div>
  );
};

export default Marketing;
