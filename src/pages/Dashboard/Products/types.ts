
export interface ProductService {
  id: string;
  business_id: string;
  name: string;
  type: 'منتج' | 'خدمة';
  description?: string | null;
  price: number;
  cost: number;
  created_at: string;
  updated_at: string;
}

export interface NewProduct {
  name: string;
  description: string;
  type: 'منتج' | 'خدمة';
  price: number;
  cost: number;
}

export interface Business {
  id: string;
  name: string;
}

export const calculateProfitMargin = (price: number, cost: number): number => {
  if (price === 0) return 0;
  return ((price - cost) / price) * 100;
};

export const calculateProfit = (price: number, cost: number): number => {
  return price - cost;
};
