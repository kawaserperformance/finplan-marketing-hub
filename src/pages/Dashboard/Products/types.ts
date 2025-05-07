
export interface ProductService {
  id: string;
  name: string;
  description: string | null;
  type: string | null;
  price: number;
  cost: number;
  business_id: string;
  created_at: string;
}

export interface Business {
  id: string;
  name: string;
}

export interface NewProduct {
  name: string;
  description: string;
  type: string;
  price: number;
  cost: number;
}
