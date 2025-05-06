
import { useState } from 'react';
import { Card, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useMarketInfo } from '@/hooks/useMarketInfo';
import MarketBusinessSelector from '@/components/Market/MarketBusinessSelector';
import MarketTargetInfo from '@/components/Market/MarketTargetInfo';
import CompetitorsInfo from '@/components/Market/CompetitorsInfo';
import MarketSizeShare from '@/components/Market/MarketSizeShare';
import MarketShareChart from '@/components/Market/MarketShareChart';

const Market = () => {
  const [selectedBusinessId, setSelectedBusinessId] = useState<string>('');
  const { 
    loading, 
    saving, 
    formData, 
    updateFormField, 
    handleSave 
  } = useMarketInfo({ businessId: selectedBusinessId });

  if (loading && !selectedBusinessId) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">السوق المستهدف</h1>
        <p className="text-muted-foreground mt-2">تحليل السوق المستهدف والمنافسين</p>
      </div>

      <MarketBusinessSelector
        selectedBusinessId={selectedBusinessId}
        setSelectedBusinessId={setSelectedBusinessId}
        loading={loading}
      />

      {selectedBusinessId && (
        <>
          {loading ? (
            <div className="flex justify-center py-6">
              <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-primary"></div>
            </div>
          ) : (
            <>
              <div className="grid md:grid-cols-2 gap-6">
                <MarketTargetInfo
                  targetMarket={formData.target_market}
                  onChange={(value) => updateFormField('target_market', value)}
                />

                <CompetitorsInfo
                  competitors={formData.competitors}
                  onChange={(value) => updateFormField('competitors', value)}
                />
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <MarketSizeShare
                  marketSize={formData.market_size}
                  marketShare={formData.market_share}
                  onMarketSizeChange={(value) => updateFormField('market_size', value)}
                  onMarketShareChange={(value) => updateFormField('market_share', value)}
                />

                <MarketShareChart marketShare={formData.market_share} />
              </div>

              <Card>
                <CardFooter className="flex justify-end pt-6">
                  <Button onClick={handleSave} disabled={saving} className="bg-primary text-white">
                    {saving ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-t-2 border-b-2 border-white ml-2"></div>
                        جاري الحفظ...
                      </>
                    ) : (
                      'حفظ بيانات السوق'
                    )}
                  </Button>
                </CardFooter>
              </Card>
            </>
          )}
        </>
      )}
    </div>
  );
};

export default Market;
