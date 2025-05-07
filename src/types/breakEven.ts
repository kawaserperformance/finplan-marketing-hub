
import { Business } from './business';

// واجهة للجدول break_even_analysis من Supabase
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
  id?: string; // جعلناه اختيارياً لأنه قد لا يتوفر عند إنشاء بيانات جديدة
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
  safetyMargin: number;
  currentProfit: number;
  variableCostRatio: number;
  fixedCostRatio: number;
  unitsForTarget: (targetProfit: number) => number;
}

export const defaultBreakEvenData: BreakEvenData = {
  fixedCosts: 10000,
  unitPrice: 100,
  unitVariableCost: 40,
  monthlySales: 500
};
