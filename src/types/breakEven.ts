
export interface BreakEvenData {
  id?: string;
  business_id: string;
  fixed_costs: number;
  unit_variable_cost: number;
  unit_price: number;
  monthly_sales: number;
  created_at?: string;
  updated_at?: string;
  
  // Add camelCase aliases for component compatibility
  fixedCosts?: number;
  unitVariableCost?: number;
  unitPrice?: number;
  monthlySales?: number;
}

export const defaultBreakEvenData: BreakEvenData = {
  business_id: '', 
  fixed_costs: 10000,
  unit_variable_cost: 40,
  unit_price: 100,
  monthly_sales: 500,
  
  // Add camelCase aliases
  fixedCosts: 10000,
  unitVariableCost: 40,
  unitPrice: 100,
  monthlySales: 500
};

// اشتقاق نقطة التعادل
export const calculateBreakEvenPoint = (data: BreakEvenData): number => {
  const contributionMargin = data.unit_price - data.unit_variable_cost;
  
  // تجنب القسمة على صفر
  if (contributionMargin <= 0) {
    return 0;
  }
  
  return data.fixed_costs / contributionMargin;
};

// حساب إيرادات نقطة التعادل
export const calculateBreakEvenRevenue = (data: BreakEvenData): number => {
  const breakEvenPoint = calculateBreakEvenPoint(data);
  return breakEvenPoint * data.unit_price;
};

// Update BreakEvenAnalysis interface to match BreakEvenData for consistency
export interface BreakEvenAnalysis extends BreakEvenData {}

// Add the missing BreakEvenContextType - Moved to BreakEvenContext.tsx for better organization
