
import { useState } from 'react';
import { toast } from 'sonner';
import { MarketingCost } from './MarketingCostsList';
import MarketingCostsList from './MarketingCostsList';
import MarketingCostDialog from './MarketingCostDialog';

interface MarketingCostManagerProps {
  marketingCosts: MarketingCost[];
  handleAddCost: (costData: Omit<MarketingCost, 'id' | 'business_id'>) => Promise<boolean>;
  handleUpdateCost: (id: string, costData: Omit<MarketingCost, 'id' | 'business_id'>) => Promise<boolean>;
  handleDeleteCost: (id: string) => Promise<void>;
  tofuPercentage: number;
  mofuPercentage: number;
  bofuPercentage: number;
}

const MarketingCostManager = ({
  marketingCosts,
  handleAddCost,
  handleUpdateCost,
  handleDeleteCost,
  tofuPercentage,
  mofuPercentage,
  bofuPercentage
}: MarketingCostManagerProps) => {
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
  
  // حفظ تكلفة تسويقية جديدة
  const handleAddCostSubmit = async () => {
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
  
  return (
    <>
      <MarketingCostsList 
        costs={marketingCosts}
        onAddCost={handleOpenAddCostDialog}
        onEditCost={handleOpenEditCostDialog}
        onDeleteCost={handleDeleteCost}
        tofuPercentage={tofuPercentage}
        mofuPercentage={mofuPercentage}
        bofuPercentage={bofuPercentage}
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
    </>
  );
};

export default MarketingCostManager;
