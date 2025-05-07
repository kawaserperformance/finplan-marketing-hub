
import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from "sonner";
import { ProductService, NewProduct } from "../types";

export const useProducts = (selectedBusinessId: string) => {
  const [products, setProducts] = useState<ProductService[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortField, setSortField] = useState<keyof ProductService>('name');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');

  useEffect(() => {
    const fetchProducts = async () => {
      if (!selectedBusinessId) return;
      
      setLoading(true);
      try {
        const { data, error } = await supabase
          .from('products_services')
          .select('*')
          .eq('business_id', selectedBusinessId)
          .order('created_at', { ascending: false });

        if (error) {
          throw error;
        }

        setProducts(data || []);
      } catch (error: any) {
        toast.error(`خطأ في جلب المنتجات والخدمات: ${error.message}`);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [selectedBusinessId]);

  const addProduct = async (newProduct: NewProduct) => {
    if (!selectedBusinessId) {
      toast.error('الرجاء اختيار نشاط تجاري أولاً');
      return false;
    }

    try {
      const { data, error } = await supabase
        .from('products_services')
        .insert({
          business_id: selectedBusinessId,
          name: newProduct.name,
          description: newProduct.description,
          type: newProduct.type,
          price: newProduct.price,
          cost: newProduct.cost,
        })
        .select();

      if (error) {
        throw error;
      }

      toast.success('تمت إضافة المنتج/الخدمة بنجاح');
      setProducts([data[0], ...products]);
      return true;
    } catch (error: any) {
      toast.error(`خطأ في إضافة المنتج/الخدمة: ${error.message}`);
      return false;
    }
  };

  const updateProduct = async (id: string, updatedProduct: NewProduct) => {
    try {
      const { error } = await supabase
        .from('products_services')
        .update({
          name: updatedProduct.name,
          description: updatedProduct.description,
          type: updatedProduct.type,
          price: updatedProduct.price,
          cost: updatedProduct.cost,
        })
        .eq('id', id);

      if (error) {
        throw error;
      }

      toast.success('تم تحديث المنتج/الخدمة بنجاح');
      
      // Update product in the local list
      setProducts(products.map(p => 
        p.id === id ? 
        { 
          ...p, 
          name: updatedProduct.name,
          description: updatedProduct.description,
          type: updatedProduct.type,
          price: updatedProduct.price,
          cost: updatedProduct.cost,
        } : p
      ));
      
      return true;
    } catch (error: any) {
      toast.error(`خطأ في تحديث المنتج/الخدمة: ${error.message}`);
      return false;
    }
  };

  const deleteProduct = async (id: string) => {
    if (confirm('هل أنت متأكد من حذف هذا المنتج/الخدمة؟')) {
      try {
        const { error } = await supabase
          .from('products_services')
          .delete()
          .eq('id', id);

        if (error) {
          throw error;
        }

        toast.success('تم حذف المنتج/الخدمة بنجاح');
        setProducts(products.filter(p => p.id !== id));
        return true;
      } catch (error: any) {
        toast.error(`خطأ في حذف المنتج/الخدمة: ${error.message}`);
        return false;
      }
    }
    return false;
  };

  const handleSort = (field: keyof ProductService) => {
    if (field === sortField) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  return {
    products,
    loading,
    searchTerm,
    setSearchTerm,
    sortField,
    sortDirection,
    handleSort,
    addProduct,
    updateProduct,
    deleteProduct
  };
};
