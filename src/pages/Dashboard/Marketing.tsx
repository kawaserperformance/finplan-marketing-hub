import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useMarketingStrategy } from '@/hooks/useMarketingStrategy';
import BusinessSelector from '@/components/Marketing/BusinessSelector';
import MarketingBudget from '@/components/Marketing/MarketingBudget';
import MarketingChannels from '@/components/Marketing/MarketingChannels';
import MarketingCostsList from '@/components/Marketing/MarketingCostsList';
import MarketingCostDialog from '@/components/Marketing/MarketingCostDialog';
import { FunnelDistributionChart } from '@/components/Marketing/FunnelDistributionChart';
import { useBusinesses } from '@/hooks/useBusinesses';
import MarketingPageHeader from '@/components/Marketing/MarketingPageHeader';
import MarketingEmptyState from '@/components/Marketing/MarketingEmptyState';
import MarketingLoading from '@/components/Marketing/MarketingLoading';
import { MarketingCost } from '@/components/Marketing/MarketingCostsList';
import MarketingStats from '@/components/Marketing/MarketingStats';
import { SaveButton } from '@/components/Marketing/MarketingActionButton';
import { toast } from 'sonner';
import { Save } from 'lucide-react';

const Marketing = () => {
  const { user } = useAuth();
  const { businesses, loading: loadingBusinesses, selectedBusinessId, setSelectedBusinessId } = useBusinesses();
  
  // تعريف حالة أولية تستوفي متطلبات نوع MarketingCost
  const initialCostState: MarketingCost = {
    id: '',
    business_id: '',
    name: '',
    category: 'اكتساب',
    description: '',
    cost: 0
  };
  
  const [costDialogOpen, setCostDialogOpen] = useState<boolean>(false);
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [currentCost, setCurrentCost] = useState<MarketingCost>(initialCostState);
  
  const {
    loading,
    saving,
    marketingCosts,
    formData,
    handleSaveStrategy,
    handleAddCost,
    handleUpdateCost,
    handleDeleteCost,
    updateFormData,
    handleChannelToggle,
    updateFunnelPercentage,
  } = useMarketingStrategy(selectedBusinessId);

  // تغيير النشاط التجاري المحدد
  const handleBusinessChange = (businessId: string) => {
    setSelectedBusinessId(businessId);
  };

  // فتح نافذة إضافة تكلفة تسويقية
  const handleOpenAddCostDialog = () => {
    setCurrentCost(initialCostState);
    setIsEditing(false);
    setCostDialogOpen(true);
  };

  // فتح نافذة تعديل تكلفة تسويقية
  const handleOpenEditCostDialog = (cost: MarketingCost) => {
    setCurrentCost(cost);
    setIsEditing(true);
    setCostDialogOpen(true);
  };

  // تغيير بيانات التكلفة التسويقية
  const handleCostDataChange = (data: Partial<MarketingCost>) => {
    setCurrentCost(prev => ({ ...prev, ...data }));
  };

  // حساب إجمالي التكاليف التسويقية
  const calculateTotalMarketingCosts = () => {
    return marketingCosts.reduce((acc, cost) => acc + cost.cost, 0);
  };
  
  // حساب الإيرادات المتوقعة
  const calculateExpectedRevenue = () => {
    return formData.ad_cost_percentage > 0 
      ? (formData.budget * 100) / formData.ad_cost_percentage 
      : 0;
  };

  // حفظ تكلفة تسويقية جديدة
  const handleAddCostSubmit = async () => {
    if (!selectedBusinessId) return;
    
    const success = await handleAddCost({
      name: currentCost.name,
      category: currentCost.category,
      description: currentCost.description || '',
      cost: currentCost.cost,
    });
    
    if (success) {
      setCostDialogOpen(false);
      toast.success('تمت إضافة التكلفة التسويقية بنجاح');
    }
  };

  // تحديث تكلفة تسويقية
  const handleUpdateCostSubmit = async () => {
    if (!currentCost.id) return;
    
    const success = await handleUpdateCost(currentCost.id, {
      name: currentCost.name,
      category: currentCost.category,
      description: currentCost.description || '',
      cost: currentCost.cost,
    });
    
    if (success) {
      setCostDialogOpen(false);
      toast.success('تم تحديث التكلفة التسويقية بنجاح');
    }
  };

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
          <BusinessSelector 
            businesses={businesses} 
            selectedBusinessId={selectedBusinessId}
            onBusinessChange={handleBusinessChange}
          />

          {loading ? (
            <MarketingLoading />
          ) : (
            <>
              {/* إحصائيات التسويق */}
              <MarketingStats 
                totalBudget={formData.budget}
                costsTotal={calculateTotalMarketingCosts()}
                adCostPercentage={formData.ad_cost_percentage}
                expectedRevenue={calculateExpectedRevenue()}
              />
              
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
            </>
          )}
          
          <FunnelDistributionChart 
            tofuPercentage={formData.tofu_percentage} 
            mofuPercentage={formData.mofu_percentage} 
            bofuPercentage={formData.bofu_percentage}
            onFunnelPercentageChange={updateFunnelPercentage}
          />

          <MarketingCostsList 
            costs={marketingCosts}
            onAddCost={handleOpenAddCostDialog}
            onEditCost={handleOpenEditCostDialog}
            onDeleteCost={handleDeleteCost}
            tofuPercentage={formData.tofu_percentage}
            mofuPercentage={formData.mofu_percentage}
            bofuPercentage={formData.bofu_percentage}
          />

          <MarketingCostDialog
            open={costDialogOpen}
            onOpenChange={setCostDialogOpen}
            onAddCost={handleAddCostSubmit}
            onUpdateCost={handleUpdateCostSubmit}
            costData={currentCost}
            onCostDataChange={handleCostDataChange}
            isEditing={isEditing}
          />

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
      )}
    </div>
  );
};

export default Marketing;
