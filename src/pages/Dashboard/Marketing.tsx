
import { useState, useEffect } from 'react';
import MarketingPageHeader from '@/components/Marketing/MarketingPageHeader';
import MarketingBusinessSelector from '@/components/Marketing/MarketingBusinessSelector';
import MarketingContent from '@/components/Marketing/MarketingContent';
import MarketingEmptyState from '@/components/Marketing/MarketingEmptyState';
import { useBusinesses } from '@/hooks/useBusinesses';
import MarketingLoading from '@/components/Marketing/MarketingLoading';
import { Card } from '@/components/ui/card';

const Marketing = () => {
  const { businesses, loading: loadingBusinesses, selectedBusinessId, setSelectedBusinessId } = useBusinesses();
  
  const handleBusinessChange = (businessId: string) => {
    setSelectedBusinessId(businessId);
  };

  if (loadingBusinesses) {
    return (
      <div className="space-y-8 px-2 md:px-4">
        <MarketingPageHeader />
        <MarketingLoading />
      </div>
    );
  }

  return (
    <div className="space-y-8 px-2 md:px-4 animate-fade-in pb-10">
      <MarketingPageHeader />

      {businesses.length === 0 ? (
        <MarketingEmptyState />
      ) : (
        <>
          <Card className="p-6 shadow-sm hover:shadow-md transition-all bg-gradient-to-r from-muted/50 to-card border">
            <MarketingBusinessSelector 
              onBusinessChange={handleBusinessChange}
              titleText="اختر النشاط التجاري"
              descriptionText="اختر النشاط التجاري لعرض وإدارة استراتيجية التسويق"  
            />
          </Card>
          
          {selectedBusinessId && (
            <div className="mt-8">
              <MarketingContent selectedBusinessId={selectedBusinessId} />
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Marketing;
