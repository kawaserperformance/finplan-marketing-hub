
import { useState } from "react";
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
  const [activeTab, setActiveTab] = useState("financial");
  
  return (
    <div className="w-full overflow-hidden">
      <Tabs defaultValue="financial" className="w-full" onValueChange={setActiveTab}>
        <TabsList className="w-full grid grid-cols-3 mb-2">
          <TabsTrigger value="financial" className="text-xs sm:text-sm">التقارير المالية</TabsTrigger>
          <TabsTrigger value="marketing" className="text-xs sm:text-sm">تقارير التسويق</TabsTrigger>
          <TabsTrigger value="market" className="text-xs sm:text-sm">تقارير السوق</TabsTrigger>
        </TabsList>
        
        <div className="overflow-x-auto">
          <TabsContent value="financial" className="space-y-6 mt-4 min-h-[400px]">
            <FinancialReportsTab cashFlowData={cashFlowData} />
          </TabsContent>
          
          <TabsContent value="marketing" className="space-y-6 mt-4 min-h-[400px]">
            <MarketingReportsTab channelPerformanceData={channelPerformanceData} />
          </TabsContent>
          
          <TabsContent value="market" className="space-y-6 mt-4 min-h-[400px]">
            <MarketReportsTab marketShareData={marketShareData} />
          </TabsContent>
        </div>
      </Tabs>
      
      {selectedBusiness && activeTab === "marketing" && (
        <div className="mt-6">
          <MarketingExportOptions businessName={selectedBusiness?.name} />
        </div>
      )}
    </div>
  );
};

export default ReportTabs;
