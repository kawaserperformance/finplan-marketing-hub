
import { useState } from 'react';
import { FinancialPlanInfo, CostBreakdown } from '@/components/Financial/types';

export const useFinancialFormState = (financialInfo: FinancialPlanInfo | null) => {
  const [formData, setFormData] = useState({
    initial_investment: financialInfo?.initial_investment || 0,
    monthly_operating_costs: financialInfo?.monthly_operating_costs || 0,
    breakeven_point: financialInfo?.breakeven_point || '',
  });
  
  const [costBreakdown, setCostBreakdown] = useState<CostBreakdown>({
    rent: 0,
    utilities: 0,
    salaries: 0,
    marketing: 0,
    other: 0,
  });
  
  // تحديث الفورم بناءً على تغيير البيانات المالية
  const updateFormDataFromFinancialInfo = (info: FinancialPlanInfo | null) => {
    if (info) {
      setFormData({
        initial_investment: info.initial_investment || 0,
        monthly_operating_costs: info.monthly_operating_costs || 0,
        breakeven_point: info.breakeven_point || '',
      });
    } else {
      setFormData({
        initial_investment: 0,
        monthly_operating_costs: 0,
        breakeven_point: '',
      });
    }
  };

  return {
    formData,
    setFormData,
    costBreakdown,
    setCostBreakdown,
    updateFormDataFromFinancialInfo
  };
};
