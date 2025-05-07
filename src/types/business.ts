
export interface BusinessParameters {
  id?: string;
  business_id: string;
  monthly_units: number;
  unit_direct_cost: number;
  monthly_fixed_cost: number;
  profit_margin_percentage: number;
  variable_cost_percentage: number;
  initial_investment: number;
  tofu_percentage: number;
  mofu_percentage: number;
  bofu_percentage: number;
  created_at?: string;
  updated_at?: string;
}

export interface Business {
  id: string;
  name: string;
  description?: string;
  user_id: string;
  industry?: string;
  status?: string;
  legal_structure?: string;
  establishment_date?: string;
  created_at?: string;
  updated_at?: string;
}
