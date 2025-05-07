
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
  fixedCosts: number;
  unitVariableCost: number;
  unitPrice: number;
  monthlySales: number;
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
  // Use both camelCase and snake_case properties to ensure compatibility
  const price = data.unit_price || data.unitPrice || 0;
  const variableCost = data.unit_variable_cost || data.unitVariableCost || 0;
  const fixedCosts = data.fixed_costs || data.fixedCosts || 0;
  
  const contributionMargin = price - variableCost;
  
  // Avoid division by zero
  if (contributionMargin <= 0) {
    return 0;
  }
  
  return fixedCosts / contributionMargin;
};

// Calculate break-even revenue
export const calculateBreakEvenRevenue = (data: BreakEvenData): number => {
  const breakEvenPoint = calculateBreakEvenPoint(data);
  const price = data.unit_price || data.unitPrice || 0;
  return breakEvenPoint * price;
};

// Calculate contribution margin
export const calculateContributionMargin = (data: BreakEvenData): number => {
  const price = data.unit_price || data.unitPrice || 0;
  const variableCost = data.unit_variable_cost || data.unitVariableCost || 0;
  return price - variableCost;
};

// Calculate contribution margin ratio
export const calculateContributionMarginRatio = (data: BreakEvenData): number => {
  const price = data.unit_price || data.unitPrice || 0;
  const contributionMargin = calculateContributionMargin(data);
  
  if (price <= 0) return 0;
  return (contributionMargin / price) * 100;
};

// Calculate safety margin
export const calculateSafetyMargin = (data: BreakEvenData): number => {
  const breakEvenPoint = calculateBreakEvenPoint(data);
  const sales = data.monthly_sales || data.monthlySales || 0;
  
  if (sales <= 0 || breakEvenPoint <= 0) return 0;
  return (1 - (breakEvenPoint / sales)) * 100;
};

// Calculate current profit
export const calculateCurrentProfit = (data: BreakEvenData): number => {
  const sales = data.monthly_sales || data.monthlySales || 0;
  const price = data.unit_price || data.unitPrice || 0;
  const variableCost = data.unit_variable_cost || data.unitVariableCost || 0;
  const fixedCosts = data.fixed_costs || data.fixedCosts || 0;
  
  return (sales * price) - (fixedCosts + (sales * variableCost));
};

// Calculate variable cost ratio
export const calculateVariableCostRatio = (data: BreakEvenData): number => {
  const price = data.unit_price || data.unitPrice || 0;
  const variableCost = data.unit_variable_cost || data.unitVariableCost || 0;
  
  if (price <= 0) return 0;
  return (variableCost / price) * 100;
};

// Calculate fixed cost ratio
export const calculateFixedCostRatio = (data: BreakEvenData): number => {
  const sales = data.monthly_sales || data.monthlySales || 0;
  const price = data.unit_price || data.unitPrice || 0;
  const fixedCosts = data.fixed_costs || data.fixedCosts || 0;
  
  const totalRevenue = sales * price;
  if (totalRevenue <= 0) return 0;
  return (fixedCosts / totalRevenue) * 100;
};

// Calculate units needed to achieve target profit
export const calculateUnitsForTargetProfit = (data: BreakEvenData, targetProfit: number): number => {
  const price = data.unit_price || data.unitPrice || 0;
  const variableCost = data.unit_variable_cost || data.unitVariableCost || 0;
  const fixedCosts = data.fixed_costs || data.fixedCosts || 0;
  
  const contributionMargin = price - variableCost;
  
  // Avoid division by zero
  if (contributionMargin <= 0) {
    return 0;
  }
  
  return (fixedCosts + targetProfit) / contributionMargin;
};

// Update BreakEvenAnalysis interface to match BreakEvenData for consistency
export interface BreakEvenAnalysis extends BreakEvenData {}
