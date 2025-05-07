
export interface Business {
  id: string;
  name: string;
  description?: string | null;
  user_id: string; // This is required as per the error message
  created_at?: string;
  updated_at?: string;
  business_type?: string;
  monthly_revenue?: number;
  monthly_expenses?: number;
  legal_structure?: string;
  establishment_date?: string | null;
}
