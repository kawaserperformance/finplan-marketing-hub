
export interface FinancialPlanInfo {
  id: string;
  business_id: string;
  initial_investment: number | null;
  monthly_operating_costs: number | null;
  breakeven_point: string | null;
  created_at: string;
  updated_at: string;
}

export interface CostBreakdown {
  rent: number;
  utilities: number;
  salaries: number;
  marketing: number;
  other: number;
}

export interface Product {
  id: string;
  business_id: string;
  name: string;
  description?: string;
  price: number;
  cost: number;
  created_at: string;
  updated_at: string;
}
