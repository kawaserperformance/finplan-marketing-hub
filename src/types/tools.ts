
import { Json } from '@/integrations/supabase/types';

export interface Competitor {
  id: number;
  name: string;
  pricing: number;
  quality: number;
  marketing: number;
  service: number;
  innovation: number;
}

export interface BudgetDistribution {
  name: string;
  value: number;
}

export interface CompetitorAnalysisData {
  id?: string;
  business_id: string;
  competitors: Competitor[];
}

export interface MarketingBudgetData {
  id?: string;
  business_id: string;
  total_budget: number;
  distribution: BudgetDistribution[];
}

// دوال مساعدة للتحويل من وإلى أنواع Json لقاعدة البيانات
export const competitorsToJson = (competitors: Competitor[]): Json => {
  return { competitors } as unknown as Json;
};

export const jsonToCompetitors = (json: Json): Competitor[] => {
  if (typeof json === 'string') {
    try {
      return JSON.parse(json).competitors || [];
    } catch (e) {
      console.error('Error parsing competitors JSON:', e);
      return [];
    }
  } else if (typeof json === 'object' && json !== null && 'competitors' in json) {
    return (json.competitors as unknown) as Competitor[] || [];
  }
  return [];
};

export const distributionToJson = (distribution: BudgetDistribution[]): Json => {
  return distribution as unknown as Json;
};

export const jsonToDistribution = (json: Json): BudgetDistribution[] => {
  if (typeof json === 'string') {
    try {
      return JSON.parse(json);
    } catch (e) {
      console.error('Error parsing distribution JSON:', e);
      return [];
    }
  } else if (Array.isArray(json)) {
    return json as unknown as BudgetDistribution[];
  }
  return [];
};
