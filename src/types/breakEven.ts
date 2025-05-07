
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

// Calculate break-even point
export const calculateBreakEvenPoint = (data: BreakEvenData): number => {
  const contributionMargin = data.unit_price - data.unit_variable_cost;
  
  // Avoid division by zero
  if (contributionMargin <= 0) {
    return 0;
  }
  
  return data.fixed_costs / contributionMargin;
};

// Calculate break-even revenue
export const calculateBreakEvenRevenue = (data: BreakEvenData): number => {
  const breakEvenPoint = calculateBreakEvenPoint(data);
  return breakEvenPoint * data.unit_price;
};

// Calculate contribution margin
export const calculateContributionMargin = (data: BreakEvenData): number => {
  return data.unit_price - data.unit_variable_cost;
};

// Calculate contribution margin ratio
export const calculateContributionMarginRatio = (data: BreakEvenData): number => {
  if (data.unit_price <= 0) return 0;
  return ((data.unit_price - data.unit_variable_cost) / data.unit_price) * 100;
};

// Calculate safety margin
export const calculateSafetyMargin = (data: BreakEvenData): number => {
  const breakEvenPoint = calculateBreakEvenPoint(data);
  if (data.monthly_sales <= 0 || breakEvenPoint <= 0) return 0;
  
  return (1 - (breakEvenPoint / data.monthly_sales)) * 100;
};

// Calculate current profit
export const calculateCurrentProfit = (data: BreakEvenData): number => {
  return (data.monthly_sales * data.unit_price) - 
    (data.fixed_costs + (data.monthly_sales * data.unit_variable_cost));
};

// Calculate variable cost ratio
export const calculateVariableCostRatio = (data: BreakEvenData): number => {
  if (data.unit_price <= 0) return 0;
  return (data.unit_variable_cost / data.unit_price) * 100;
};

// Calculate fixed cost ratio
export const calculateFixedCostRatio = (data: BreakEvenData): number => {
  const totalRevenue = data.monthly_sales * data.unit_price;
  if (totalRevenue <= 0) return 0;
  return (data.fixed_costs / totalRevenue) * 100;
};

// Calculate units needed to achieve target profit
export const calculateUnitsForTargetProfit = (data: BreakEvenData, targetProfit: number): number => {
  const contributionMargin = data.unit_price - data.unit_variable_cost;
  
  // Avoid division by zero
  if (contributionMargin <= 0) {
    return 0;
  }
  
  return (data.fixed_costs + targetProfit) / contributionMargin;
};

// Update BreakEvenAnalysis interface to match BreakEvenData for consistency
export interface BreakEvenAnalysis extends BreakEvenData {}
