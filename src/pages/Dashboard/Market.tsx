
import { Card, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useState } from 'react';
import { useMarketInfo } from '@/hooks/useMarketInfo';
import { useMarketTrends } from '@/hooks/useMarketTrends';

// Import market components
import MarketBusinessSelector from '@/components/Market/MarketBusinessSelector';
import MarketTargetInfo from '@/components/Market/MarketTargetInfo';
import CompetitorsInfo from '@/components/Market/CompetitorsInfo';
import MarketSizeShare from '@/components/Market/MarketSizeShare';
import MarketShareChart from '@/components/Market/MarketShareChart';
import MarketTrendChart from '@/components/Market/MarketTrendChart';
import CompetitorsMatrix from '@/components/Market/CompetitorsMatrix';
import MarketSegmentation from '@/components/Market/MarketSegmentation';
import MarketAnalysisTips from '@/components/Market/MarketAnalysisTips';
import MarketExportOptions from '@/components/Market/MarketExportOptions';

const Market = () => {
  const [selectedBusinessId, setSelectedBusinessId] = useState<string>('');
  
  const { 
    loading: marketInfoLoading, 
    saving, 
    formData, 
    updateFormField, 
    handleSave 
  } = useMarketInfo({ businessId: selectedBusinessId });
  
  const {
    marketTrendData,
    isLoading: trendLoading,
  } = useMarketTrends({ businessId: selectedBusinessId });

  // Loading state when no business selected yet
  if (marketInfoLoading && !selectedBusinessId) {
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
        <p className="text-muted-foreground mt-2">تحليل السوق المستهدف والمنافسين والاتجاهات</p>
      </div>

      <MarketBusinessSelector
        selectedBusinessId={selectedBusinessId}
        setSelectedBusinessId={setSelectedBusinessId}
        loading={marketInfoLoading}
      />

      {selectedBusinessId && (
        <>
          {marketInfoLoading ? (
            <div className="flex justify-center py-6">
              <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-primary"></div>
            </div>
          ) : (
            <>
              <MarketContent 
                formData={formData}
                updateFormField={updateFormField}
                marketTrendData={marketTrendData}
                trendLoading={trendLoading}
              />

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

interface MarketContentProps {
  formData: any;
  updateFormField: (field: string, value: any) => void;
  marketTrendData: any[];
  trendLoading: boolean;
}

const MarketContent = ({ 
  formData, 
  updateFormField, 
  marketTrendData, 
  trendLoading 
}: MarketContentProps) => {
  return (
    <Tabs defaultValue="overview" className="w-full">
      <TabsList className="grid grid-cols-3 mb-6">
        <TabsTrigger value="overview">نظرة عامة</TabsTrigger>
        <TabsTrigger value="analysis">تحليل متقدم</TabsTrigger>
        <TabsTrigger value="trends">الاتجاهات والتنبؤات</TabsTrigger>
      </TabsList>
      
      {/* Tab 1: Overview */}
      <TabsContent value="overview" className="space-y-6">
        <MarketOverviewTab 
          formData={formData} 
          updateFormField={updateFormField}
        />
      </TabsContent>
      
      {/* Tab 2: Advanced Analysis */}
      <TabsContent value="analysis" className="space-y-6">
        <MarketAnalysisTab />
      </TabsContent>
      
      {/* Tab 3: Trends */}
      <TabsContent value="trends" className="space-y-6">
        <div className="grid gap-6">
          <MarketTrendChart 
            data={marketTrendData}
            isLoading={trendLoading}
          />
        </div>
      </TabsContent>
    </Tabs>
  );
};

interface MarketOverviewTabProps {
  formData: any;
  updateFormField: (field: string, value: any) => void;
}

const MarketOverviewTab = ({ formData, updateFormField }: MarketOverviewTabProps) => {
  return (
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

        <MarketShareChart 
          marketShare={formData.market_share}
          id="market-share-chart"
        />
      </div>
    </>
  );
};

const MarketAnalysisTab = () => {
  return (
    <>
      <div className="grid md:grid-cols-2 gap-6">
        <CompetitorsMatrix competitors={[]} />
        <MarketSegmentation />
      </div>
      
      <div className="grid md:grid-cols-2 gap-6">
        <MarketAnalysisTips />
        <MarketExportOptions businessName="نشاطي التجاري" />
      </div>
    </>
  );
};

export default Market;
