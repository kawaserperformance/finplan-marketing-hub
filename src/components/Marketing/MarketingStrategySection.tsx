
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { SaveButton } from '@/components/Marketing/MarketingActionButton';
import { toast } from 'sonner';
import { MarketingFormData } from '@/types/marketing';
import MarketingBudget from '@/components/Marketing/MarketingBudget';
import MarketingChannels from '@/components/Marketing/MarketingChannels';
import { FunnelDistributionChart } from '@/components/Marketing/FunnelDistributionChart';
import MarketingFunnelDiagram from './MarketingFunnelDiagram';
import MarketDataSummary from './MarketDataSummary';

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

        <MarketingChannels
          selectedChannels={formData.channels}
          onChannelToggle={handleChannelToggle}
        />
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
