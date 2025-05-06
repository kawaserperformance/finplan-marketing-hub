
import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from "sonner";

// Import components
import BusinessSelector from '@/components/Marketing/BusinessSelector';
import MarketingBudget from '@/components/Marketing/MarketingBudget';
import MarketingChannels from '@/components/Marketing/MarketingChannels';
import MarketingCostsList from '@/components/Marketing/MarketingCostsList';
import MarketingCostDialog from '@/components/Marketing/MarketingCostDialog';

// Import hooks
import { useMarketingStrategy } from '@/hooks/useMarketingStrategy';
import { MarketingCost } from '@/components/Marketing/MarketingCostsList';

const Marketing = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [businesses, setBusinesses] = useState<{id: string, name: string}[]>([]);
  const [selectedBusinessId, setSelectedBusinessId] = useState<string>('');
  const [openDialog, setOpenDialog] = useState(false);
  const [editingCost, setEditingCost] = useState<MarketingCost | null>(null);
  const [newMarketingCost, setNewMarketingCost] = useState<{
    name: string;
    category: string;
    description: string;
    cost: number;
  }>({
    name: '',
    category: 'اكتساب',
    description: '',
    cost: 0,
  });

  // Use the custom hook for marketing strategy logic
  const { 
    loading: strategyLoading,
    saving,
    formData,
    marketingCosts,
    handleSaveStrategy,
    handleAddCost: addCostToDb,
    handleUpdateCost: updateCostInDb,
    handleDeleteCost,
    updateFormData,
    handleChannelToggle,
    updateFunnelPercentage,
  } = useMarketingStrategy(selectedBusinessId);

  // Fetch businesses
  useEffect(() => {
    const fetchBusinesses = async () => {
      try {
        if (!user?.id) return;

        const { data, error } = await supabase
          .from('business_info')
          .select('id, name')
          .eq('user_id', user.id);

        if (error) {
          throw error;
        }

        setBusinesses(data || []);
        if (data && data.length > 0) {
          setSelectedBusinessId(data[0].id);
        }
      } catch (error: any) {
        toast.error(`خطأ في جلب بيانات الأعمال: ${error.message}`);
      } finally {
        setLoading(false);
      }
    };

    fetchBusinesses();
  }, [user]);

  // Handle marketing cost form
  const resetCostForm = () => {
    setNewMarketingCost({
      name: '',
      category: 'اكتساب',
      description: '',
      cost: 0,
    });
  };

  const openAddCostDialog = () => {
    resetCostForm();
    setEditingCost(null);
    setOpenDialog(true);
  };

  const openEditCostDialog = (cost: MarketingCost) => {
    setEditingCost(cost);
    setNewMarketingCost({
      name: cost.name,
      category: cost.category,
      description: cost.description || '',
      cost: cost.cost,
    });
    setOpenDialog(true);
  };

  const handleAddCost = async () => {
    const success = await addCostToDb(newMarketingCost);
    if (success) {
      setOpenDialog(false);
      resetCostForm();
    }
  };

  const handleUpdateCost = async () => {
    if (!editingCost) return;
    
    const success = await updateCostInDb(editingCost.id, newMarketingCost);
    if (success) {
      setOpenDialog(false);
      setEditingCost(null);
      resetCostForm();
    }
  };

  if (loading && businesses.length === 0) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">استراتيجية التسويق</h1>
        <p className="text-muted-foreground mt-2">تخطيط ميزانية التسويق وتحليل القنوات</p>
      </div>

      {businesses.length === 0 ? (
        <Card>
          <CardHeader>
            <CardTitle>لا يوجد أعمال تجارية</CardTitle>
            <CardDescription>
              لا يمكنك إضافة استراتيجية تسويق حتى تقوم بإنشاء نشاط تجاري أولاً
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild>
              <a href="/dashboard/new-business">إنشاء نشاط تجاري</a>
            </Button>
          </CardContent>
        </Card>
      ) : (
        <>
          <BusinessSelector 
            businesses={businesses}
            selectedBusinessId={selectedBusinessId}
            onBusinessChange={(id) => setSelectedBusinessId(id)}
          />

          {strategyLoading ? (
            <div className="flex justify-center py-6">
              <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-primary"></div>
            </div>
          ) : (
            <>
              <div className="grid md:grid-cols-2 gap-6">
                <MarketingBudget
                  budget={formData.budget}
                  adCostPercentage={formData.ad_cost_percentage}
                  tofuPercentage={formData.tofu_percentage}
                  mofuPercentage={formData.mofu_percentage}
                  bofuPercentage={formData.bofu_percentage}
                  onBudgetChange={(value) => updateFormData('budget', value)}
                  onAdCostPercentageChange={(value) => updateFormData('ad_cost_percentage', value)}
                  onFunnelPercentageChange={updateFunnelPercentage}
                />

                <MarketingChannels
                  selectedChannels={formData.channels}
                  onChannelToggle={handleChannelToggle}
                />
              </div>

              <MarketingCostsList
                costs={marketingCosts}
                onAddCost={openAddCostDialog}
                onEditCost={openEditCostDialog}
                onDeleteCost={handleDeleteCost}
                tofuPercentage={formData.tofu_percentage}
                mofuPercentage={formData.mofu_percentage}
                bofuPercentage={formData.bofu_percentage}
              />

              <MarketingCostDialog
                open={openDialog}
                onOpenChange={setOpenDialog}
                onAddCost={handleAddCost}
                onUpdateCost={handleUpdateCost}
                costData={newMarketingCost}
                onCostDataChange={(data) => setNewMarketingCost({...newMarketingCost, ...data})}
                isEditing={!!editingCost}
              />

              <Card>
                <CardFooter className="flex justify-end pt-6">
                  <Button onClick={handleSaveStrategy} disabled={saving} className="bg-primary text-white">
                    {saving ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-t-2 border-b-2 border-white ml-2"></div>
                        جاري الحفظ...
                      </>
                    ) : (
                      'حفظ استراتيجية التسويق'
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

export default Marketing;
