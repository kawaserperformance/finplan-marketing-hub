
export interface BusinessParametersFormData {
  monthly_units: number;
  unit_direct_cost: number;
  monthly_fixed_cost: number;
  profit_margin_percentage: number;
  variable_cost_percentage: number;
  initial_investment: number;
  tofu_percentage: number;
  mofu_percentage: number;
  bofu_percentage: number;
}

export interface ValidationErrors {
  monthly_units?: string;
  unit_direct_cost?: string;
  monthly_fixed_cost?: string;
  profit_margin_percentage?: string;
  variable_cost_percentage?: string;
  initial_investment?: string;
  tofu_percentage?: string;
  mofu_percentage?: string;
  bofu_percentage?: string;
  funnelTotal?: string;
}

export interface ParameterInputProps {
  id: keyof BusinessParametersFormData;
  label: string;
  tooltip: string;
  value: number;
  error?: string;
  onChange: (field: keyof BusinessParametersFormData, value: number) => void;
}
