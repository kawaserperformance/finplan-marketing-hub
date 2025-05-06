import { useState, useEffect } from 'react';
import { toast } from "sonner";
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';

// Component imports
import LoadingSpinner from '@/components/Financial/LoadingSpinner';
import EmptyBusinessState from '@/components/Financial/EmptyBusinessState';
import FinancialHeader from '@/components/Financial/FinancialHeader';
import FinancialBusinessSelector from '@/components/Financial/FinancialBusinessSelector';
import InitialInvestmentCard from '@/components/Financial/InitialInvestmentCard';
import OperatingCostsCard from '@/components/Financial/OperatingCostsCard';
import CostBreakdownChart from '@/components/Financial/CostBreakdownChart';
import BreakevenAnalysisCard from '@/components/Financial/BreakevenAnalysisCard';
import ProfitTrendChart from '@/components/Financial/ProfitTrendChart';

// Utility imports
import { generateProfitTrendData } from '@/utils/financialUtils';

interface FinancialPlanInfo {
  id: string;
  business_id: string;
  initial_investment: number | null;
  monthly_operating_costs: number | null;
  breakeven_point: string | null;
  created_at: string;
  updated_at: string;
}

const Financial = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [businesses, setBusinesses] = useState<{id: string, name: string}[]>([]);
  const [selectedBusinessId, setSelectedBusinessId] = useState<string>('');
  const [financialInfo, setFinancialInfo] = useState<FinancialPlanInfo | null>(null);
  const [formData, setFormData] = useState({
    initial_investment: 0,
    monthly_operating_costs: 0,
    breakeven_point: '',
  });
  const [products, setProducts] = useState<any[]>([]);
  const [costBreakdown, setCostBreakdown] = useState({
    rent: 0,
    utilities: 0,
    salaries: 0,
    marketing: 0,
    other: 0,
  });

  // جلب قائمة الأعمال التجارية
  useEffect(() => {
    const fetchBusinesses = async () => {
      try {
        if (!user?.id) return;

        const { data, error } = await supabase
          .from('business_info')
          .select('id, name')
          .eq('user_id', user.id);

        if (error) {
          throw error;
        }

        setBusinesses(data || []);
        if (data && data.length > 0) {
          setSelectedBusinessId(data[0].id);
        }
      } catch (error: any) {
        toast.error(`خطأ في جلب بيانات الأعمال: ${error.message}`);
      } finally {
        setLoading(false);
      }
    };

    fetchBusinesses();
  }, [user]);

  // جلب بيانات الخطة المالية عند اختيار نشاط تجاري
  useEffect(() => {
    const fetchFinancialInfo = async () => {
      if (!selectedBusinessId) return;
      
      setLoading(true);
      try {
        const { data, error } = await supabase
          .from('financial_plan')
          .select('*')
          .eq('business_id', selectedBusinessId)
          .maybeSingle();

        if (error) {
          throw error;
        }

        setFinancialInfo(data);
        if (data) {
          setFormData({
            initial_investment: data.initial_investment || 0,
            monthly_operating_costs: data.monthly_operating_costs || 0,
            breakeven_point: data.breakeven_point || '',
          });
        } else {
          setFormData({
            initial_investment: 0,
            monthly_operating_costs: 0,
            breakeven_point: '',
          });
        }
        
        // جلب المنتجات والخدمات
        const { data: productsData, error: productsError } = await supabase
          .from('products_services')
          .select('*')
          .eq('business_id', selectedBusinessId);
          
        if (productsError) {
          throw productsError;
        }
        
        setProducts(productsData || []);
        
      } catch (error: any) {
        toast.error(`خطأ في جلب بيانات الخطة المالية: ${error.message}`);
      } finally {
        setLoading(false);
      }
    };

    fetchFinancialInfo();
  }, [selectedBusinessId]);

  const handleSave = async () => {
    if (!selectedBusinessId) {
      toast.error('الرجاء اختيار نشاط تجاري أولاً');
      return;
    }

    setSaving(true);
    try {
      // حساب نقطة التعادل بناءً على البيانات المدخلة
      const totalMonthlyCosts = formData.monthly_operating_costs + 
        Object.values(costBreakdown).reduce((acc, curr) => acc + curr, 0);
        
      let breakEvenPoint = '';
      
      if (products.length > 0) {
        // حساب متوسط هامش الربح للمنتجات
        const totalRevenue = products.reduce((acc, product) => acc + product.price, 0);
        const totalCost = products.reduce((acc, product) => acc + product.cost, 0);
        if (totalRevenue > 0) {
          const averageMargin = (totalRevenue - totalCost) / totalRevenue;
          if (averageMargin > 0) {
            const unitsNeeded = Math.ceil(totalMonthlyCosts / averageMargin / (totalRevenue / products.length));
            breakEvenPoint = `تحتاج إلى بيع ${unitsNeeded} وحدة شهرياً للوصول إلى نقطة التعادل`;
          }
        }
      }

      if (financialInfo) {
        // تحديث البيانات الموجودة
        const { error } = await supabase
          .from('financial_plan')
          .update({
            initial_investment: formData.initial_investment,
            monthly_operating_costs: totalMonthlyCosts,
            breakeven_point: breakEvenPoint || formData.breakeven_point,
          })
          .eq('id', financialInfo.id);

        if (error) {
          throw error;
        }

        toast.success('تم تحديث بيانات الخطة المالية بنجاح');
      } else {
        // إنشاء بيانات جديدة
        const { data, error } = await supabase
          .from('financial_plan')
          .insert({
            business_id: selectedBusinessId,
            initial_investment: formData.initial_investment,
            monthly_operating_costs: totalMonthlyCosts,
            breakeven_point: breakEvenPoint,
          })
          .select();

        if (error) {
          throw error;
        }

        setFinancialInfo(data[0]);
        toast.success('تم حفظ بيانات الخطة المالية بنجاح');
      }
      
      // تحديث البيانات المعروضة
      setFormData({
        ...formData,
        monthly_operating_costs: totalMonthlyCosts,
        breakeven_point: breakEvenPoint || formData.breakeven_point
      });
      
    } catch (error: any) {
      toast.error(`خطأ في حفظ بيانات الخطة المالية: ${error.message}`);
    } finally {
      setSaving(false);
    }
  };

  const calculateTotalOperatingCosts = () => {
    return formData.monthly_operating_costs + 
      Object.values(costBreakdown).reduce((acc, curr) => acc + curr, 0);
  };
  
  const calculateAnnualExpenses = () => {
    return calculateTotalOperatingCosts() * 12;
  };
  
  const calculateExpectedAnnualProfit = () => {
    const totalMonthlyRevenue = products.reduce((acc, product) => acc + product.price, 0) * 30; // تقدير تقريبي
    return totalMonthlyRevenue * 12 - calculateAnnualExpenses();
  };

  // Generate profit trend data
  const profitTrendData = (() => {
    const totalMonthlyCost = calculateTotalOperatingCosts();
    const monthlyRevenue = products.length > 0 
      ? products.reduce((acc, p) => acc + (p.price * 30), 0) 
      : totalMonthlyCost * 1.2; // Estimate revenue if no products
    
    const monthlyProfit = monthlyRevenue - totalMonthlyCost;
    return generateProfitTrendData(monthlyProfit);
  })();

  if (loading && businesses.length === 0) {
    return <LoadingSpinner />;
  }

  return (
    <div className="space-y-6">
      <FinancialHeader 
        saving={saving} 
        onSave={handleSave} 
        selectedBusinessId={selectedBusinessId} 
      />

      {businesses.length === 0 ? (
        <EmptyBusinessState />
      ) : (
        <>
          <FinancialBusinessSelector 
            businesses={businesses} 
            selectedBusinessId={selectedBusinessId}
            onSelect={setSelectedBusinessId}
          />

          {loading ? (
            <div className="flex justify-center py-6">
              <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-primary"></div>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                <InitialInvestmentCard 
                  initialInvestment={formData.initial_investment}
                  onChange={(value) => setFormData({ ...formData, initial_investment: value })}
                />

                <OperatingCostsCard 
                  costBreakdown={costBreakdown}
                  onChange={setCostBreakdown}
                  calculateTotalOperatingCosts={calculateTotalOperatingCosts}
                  calculateAnnualExpenses={calculateAnnualExpenses}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                <CostBreakdownChart costBreakdown={costBreakdown} />

                <BreakevenAnalysisCard 
                  breakEvenPoint={formData.breakeven_point}
                  products={products}
                  calculateExpectedAnnualProfit={calculateExpectedAnnualProfit}
                  initialInvestment={formData.initial_investment}
                />
              </div>

              {/* رسم بياني لتوقعات الأرباح */}
              <ProfitTrendChart profitTrendData={profitTrendData} />
            </>
          )}
        </>
      )}
    </div>
  );
};

export default Financial;
