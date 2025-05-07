
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { SaveButton } from '@/components/Marketing/MarketingActionButton';
import { toast } from 'sonner';
import { MarketingFormData } from '@/types/marketing';
import MarketingBudget from '@/components/Marketing/MarketingBudget';
import { FunnelDistributionChart } from '@/components/Marketing/FunnelDistributionChart';
import MarketingFunnelDiagram from './MarketingFunnelDiagram';
import MarketDataSummary from './MarketDataSummary';
import MarketingChannelSelector from './MarketingChannelSelector';
import { TrendingUp } from 'lucide-react';

interface MarketingStrategyProps {
  formData: MarketingFormData;
  saving: boolean;
  updateFormData: (field: keyof MarketingFormData, value: any) => void;
  handleChannelToggle: (channelId: string) => void;
  updateFunnelPercentage: (stage: string, value: number) => void;
  handleSaveStrategy: () => Promise<boolean>;
  marketData: any;
}

const MarketingStrategySection = ({
  formData,
  saving,
  updateFormData,
  handleChannelToggle,
  updateFunnelPercentage,
  handleSaveStrategy,
  marketData
}: MarketingStrategyProps) => {
  
  // حفظ الاستراتيجية مع رسالة نجاح
  const handleSaveStrategyWithToast = async () => {
    const success = await handleSaveStrategy();
    if (success) {
      toast.success('تم حفظ استراتيجية التسويق بنجاح', {
        description: 'تم حفظ التغييرات بنجاح في قاعدة البيانات',
        action: {
          label: 'حسناً',
          onClick: () => console.log('تم إغلاق التنبيه')
        }
      });
    }
  };
  
  return (
    <>
      {/* ملخص بيانات السوق */}
      <MarketDataSummary marketData={marketData} />
      
      <div className="grid md:grid-cols-2 gap-6">
        <MarketingBudget
          budget={formData.budget}
          adCostPercentage={formData.ad_cost_percentage}
          onBudgetChange={(value) => updateFormData('budget', value)}
          onAdCostPercentageChange={(value) => updateFormData('ad_cost_percentage', value)}
        />

        <Card className="overflow-hidden border border-border shadow-sm hover:shadow-md transition-all">
          <div className="bg-gradient-to-r from-primary/10 to-transparent p-6 border-b border-border/50">
            <div className="flex items-center space-x-2 space-x-reverse">
              <TrendingUp className="h-5 w-5 text-primary" />
              <h3 className="text-xl font-semibold">القنوات التسويقية</h3>
            </div>
            <p className="text-sm text-muted-foreground mt-1">
              اختر القنوات التسويقية التي ستستخدمها في حملتك الإعلانية
            </p>
          </div>
          <CardContent className="p-6">
            <MarketingChannelSelector
              selectedChannels={formData.channels}
              onChannelToggle={handleChannelToggle}
            />
          </CardContent>
        </Card>
      </div>
      
      <div className="grid md:grid-cols-2 gap-6">
        <FunnelDistributionChart 
          tofuPercentage={formData.tofu_percentage} 
          mofuPercentage={formData.mofu_percentage} 
          bofuPercentage={formData.bofu_percentage}
          onFunnelPercentageChange={updateFunnelPercentage}
        />
        
        <MarketingFunnelDiagram
          tofuPercentage={formData.tofu_percentage} 
          mofuPercentage={formData.mofu_percentage} 
          bofuPercentage={formData.bofu_percentage}
        />
      </div>
      
      <Card>
        <CardFooter className="flex justify-end pt-6">
          <SaveButton 
            onClick={handleSaveStrategyWithToast} 
            isLoading={saving} 
            className="bg-primary text-white hover:bg-primary/90"
          >
            حفظ استراتيجية التسويق
          </SaveButton>
        </CardFooter>
      </Card>
    </>
  );
};

export default MarketingStrategySection;
