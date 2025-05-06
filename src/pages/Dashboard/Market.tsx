
import { Card, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useMarketInfo } from '@/hooks/useMarketInfo';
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
import { fetchMarketReportData, ReportType, ReportPeriod } from '@/services/marketingReports';
import { useState, useEffect } from 'react';

const Market = () => {
  const [selectedBusinessId, setSelectedBusinessId] = useState<string>('');
  const [marketTrendData, setMarketTrendData] = useState<any[]>([]);
  const [trendLoading, setTrendLoading] = useState<boolean>(false);
  const { 
    loading, 
    saving, 
    formData, 
    updateFormField, 
    handleSave 
  } = useMarketInfo({ businessId: selectedBusinessId });

  // جلب بيانات اتجاهات السوق عند تغيير النشاط التجاري المحدد
  useEffect(() => {
    const getMarketTrends = async () => {
      if (!selectedBusinessId) return;
      
      setTrendLoading(true);
      try {
        const result = await fetchMarketReportData('trends', {
          businessId: selectedBusinessId,
          reportType: ReportType.BASIC,
          period: ReportPeriod.YEARLY
        });
        
        setMarketTrendData(result.trends || []);
      } catch (error) {
        console.error('خطأ في جلب بيانات اتجاهات السوق:', error);
        // استخدام بيانات افتراضية في حالة الخطأ
        setMarketTrendData([
          { name: '2022', marketSize: 1000000, yourShare: 150000 },
          { name: '2023', marketSize: 1200000, yourShare: 240000 },
          { name: '2024', marketSize: 1500000, yourShare: 375000 },
          { name: '2025', marketSize: 1800000, yourShare: 540000 }
        ]);
      } finally {
        setTrendLoading(false);
      }
    };

    getMarketTrends();
  }, [selectedBusinessId]);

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
        <p className="text-muted-foreground mt-2">تحليل السوق المستهدف والمنافسين والاتجاهات</p>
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
              <Tabs defaultValue="overview" className="w-full">
                <TabsList className="grid grid-cols-3 mb-6">
                  <TabsTrigger value="overview">نظرة عامة</TabsTrigger>
                  <TabsTrigger value="analysis">تحليل متقدم</TabsTrigger>
                  <TabsTrigger value="trends">الاتجاهات والتنبؤات</TabsTrigger>
                </TabsList>
                
                {/* Tab 1: Overview */}
                <TabsContent value="overview" className="space-y-6">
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
                      id="market-share-chart"  // Add an ID for export functionality
                    />
                  </div>
                </TabsContent>
                
                {/* Tab 2: Advanced Analysis */}
                <TabsContent value="analysis" className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <CompetitorsMatrix competitors={[]} />
                    <MarketSegmentation />
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <MarketAnalysisTips />
                    <MarketExportOptions businessName="نشاطي التجاري" />
                  </div>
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
