
import { Business } from './business';

// Interface for the break_even_analysis table from Supabase
export interface BreakEvenAnalysis {
  id: string;
  business_id: string;
  fixed_costs: number;
  unit_price: number;
  unit_variable_cost: number;
  monthly_sales: number;
  created_at?: string;
  updated_at?: string;
}

export interface BreakEvenData {
  fixedCosts: number;
  unitPrice: number;
  unitVariableCost: number;
  monthlySales: number;
}

export interface BreakEvenContextType {
  businesses: Business[];
  selectedBusinessId: string;
  setSelectedBusinessId: (id: string) => void;
  breakEvenData: BreakEvenData;
  setBreakEvenData: React.Dispatch<React.SetStateAction<BreakEvenData>>;
  loading: boolean;
  saving: boolean;
  saveBreakEvenData: () => Promise<void>;
  breakEvenPoint: number;
  breakEvenRevenue: number;
  contributionMargin: number;
  contributionMarginRatio: number;
}

export const defaultBreakEvenData: BreakEvenData = {
  fixedCosts: 10000,
  unitPrice: 100,
  unitVariableCost: 40,
  monthlySales: 500
};
