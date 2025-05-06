
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import FinancialReportsChart from '@/components/Financial/FinancialReportsChart';
import MarketingExportOptions from '@/components/Marketing/MarketingExportOptions';
import { FinancialReportsTab } from './tabs/FinancialReportsTab';
import { MarketingReportsTab } from './tabs/MarketingReportsTab';
import { MarketReportsTab } from './tabs/MarketReportsTab';

interface ReportTabsProps {
  businesses: any[];
  selectedBusinessId: string;
  cashFlowData: any[];
  marketShareData: any[];
  channelPerformanceData: any[];
}

const ReportTabs = ({
  businesses,
  selectedBusinessId,
  cashFlowData,
  marketShareData,
  channelPerformanceData,
}: ReportTabsProps) => {
  const selectedBusiness = businesses.find(b => b.id === selectedBusinessId);
  
  return (
    <>
      <Tabs defaultValue="financial" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="financial">التقارير المالية</TabsTrigger>
          <TabsTrigger value="marketing">تقارير التسويق</TabsTrigger>
          <TabsTrigger value="market">تقارير السوق</TabsTrigger>
        </TabsList>
        
        <TabsContent value="financial" className="space-y-6 mt-6">
          <FinancialReportsTab cashFlowData={cashFlowData} />
        </TabsContent>
        
        <TabsContent value="marketing" className="space-y-6 mt-6">
          <MarketingReportsTab channelPerformanceData={channelPerformanceData} />
        </TabsContent>
        
        <TabsContent value="market" className="space-y-6 mt-6">
          <MarketReportsTab marketShareData={marketShareData} />
        </TabsContent>
      </Tabs>
      
      <MarketingExportOptions businessName={selectedBusiness?.name} />
    </>
  );
};

export default ReportTabs;
