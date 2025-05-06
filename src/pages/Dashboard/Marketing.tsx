
import { useState } from 'react';
import MarketingPageHeader from '@/components/Marketing/MarketingPageHeader';
import MarketingBusinessSelector from '@/components/Marketing/MarketingBusinessSelector';
import MarketingContent from '@/components/Marketing/MarketingContent';
import MarketingEmptyState from '@/components/Marketing/MarketingEmptyState';
import { useBusinesses } from '@/hooks/useBusinesses';

const Marketing = () => {
  const { businesses, loading: loadingBusinesses, selectedBusinessId, setSelectedBusinessId } = useBusinesses();
  
  const handleBusinessChange = (businessId: string) => {
    setSelectedBusinessId(businessId);
  };

  if (loadingBusinesses) {
    return (
      <div className="space-y-6">
        <MarketingPageHeader />
        <div className="flex items-center justify-center p-8">
          <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-primary"></div>
        </div>
      </div>
    );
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
