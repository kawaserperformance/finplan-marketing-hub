
import { useState, useEffect } from 'react';
import { FinancialPlanInfo, CostBreakdown } from '@/components/Financial/types';

export const useFinancialFormState = (financialInfo: FinancialPlanInfo | null, initialCostBreakdown: CostBreakdown) => {
  const [formData, setFormData] = useState({
    initial_investment: financialInfo?.initial_investment || 0,
    monthly_operating_costs: financialInfo?.monthly_operating_costs || 0,
    breakeven_point: financialInfo?.breakeven_point || '',
  });
  
  const [costBreakdown, setCostBreakdown] = useState<CostBreakdown>(initialCostBreakdown);
  
  // تحديث الفورم بناءً على تغيير البيانات المالية
  useEffect(() => {
    if (financialInfo) {
      setFormData({
        initial_investment: financialInfo.initial_investment || 0,
        monthly_operating_costs: financialInfo.monthly_operating_costs || 0,
        breakeven_point: financialInfo.breakeven_point || '',
      });
    }
  }, [financialInfo]);
  
  // تحديث تفصيل التكاليف عند تغيير التكاليف الأولية
  useEffect(() => {
    setCostBreakdown(initialCostBreakdown);
  }, [initialCostBreakdown]);

  // تحديث حقل معين في النموذج
  const updateFormField = (field: string, value: any) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value
    }));
  };

  return {
    formData,
    setFormData,
    updateFormField,
    costBreakdown,
    setCostBreakdown
  };
};
