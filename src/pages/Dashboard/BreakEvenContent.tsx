import React, { useState, useEffect } from 'react';
import { useBusinessSelector } from '@/hooks/useBusinessSelector';
import { useBreakEvenReduxApi } from '@/hooks/useBreakEvenReduxApi';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import LoadingSpinner from '@/components/shared/LoadingSpinner';
import NoBusinessState from '@/components/Financial/NoBusinessState';
import BreakEvenForm from '@/components/BreakEvenAnalysis/BreakEvenForm';
import { BreakEvenChartSection } from '@/components/BreakEvenAnalysis/BreakEvenChartSection';
import { BreakEvenStats } from '@/components/BreakEvenAnalysis/BreakEvenStats';
import { BreakEvenSensitivityAnalysis } from '@/components/BreakEvenAnalysis/BreakEvenSensitivityAnalysis';
import { defaultBreakEvenData } from '@/types/breakEven';
import { Save } from 'lucide-react';
import { useCurrencyFormat } from '@/hooks/useCurrencyFormat';

const BreakEvenContent = () => {
  
  const { format: formatCurrency } = useCurrencyFormat();
  const [activeTab, setActiveTab] = useState('analysis');
  
  // استخدام selector للأعمال التجارية
  const { 
    businesses, 
    selectedBusinessId,
    setSelectedBusiness,
    loading: loadingBusinesses 
  } = useBusinessSelector();
  
  // استخدام Redux للبيانات المالية
  const {
    breakEvenData: reduxBreakEvenData,
    loading,
    saving,
    handleSave,
    formatBreakEvenValue
  } = useBreakEvenReduxApi(selectedBusinessId);
  
  // إدارة حالة النموذج المحلية - with business_id added
  const [localBreakEvenData, setLocalBreakEvenData] = useState({
    ...defaultBreakEvenData,
    business_id: selectedBusinessId
  });
  
  // تحديث البيانات المحلية عند تغيير بيانات Redux
  useEffect(() => {
    if (reduxBreakEvenData) {
      setLocalBreakEvenData(reduxBreakEvenData);
    } else {
      // Make sure business_id is included
      setLocalBreakEvenData({
        ...defaultBreakEvenData,
        business_id: selectedBusinessId
      });
    }
  }, [reduxBreakEvenData, selectedBusinessId]);
  
  // Update business_id whenever selectedBusinessId changes
  useEffect(() => {
    setLocalBreakEvenData(prevData => ({
      ...prevData,
      business_id: selectedBusinessId
    }));
  }, [selectedBusinessId]);
  
  // تحديث حقل معين في البيانات المحلية
  const handleFieldChange = (field: keyof typeof localBreakEvenData, value: number) => {
    setLocalBreakEvenData(prev => ({
      ...prev,
      [field]: value,
      // Update both camelCase and snake_case versions
      ...(field === 'fixedCosts' ? { fixed_costs: value } : {}),
      ...(field === 'unitPrice' ? { unit_price: value } : {}),
      ...(field === 'unitVariableCost' ? { unit_variable_cost: value } : {}),
      ...(field === 'monthlySales' ? { monthly_sales: value } : {}),
      ...(field === 'fixed_costs' ? { fixedCosts: value } : {}),
      ...(field === 'unit_price' ? { unitPrice: value } : {}),
      ...(field === 'unit_variable_cost' ? { unitVariableCost: value } : {}),
      ...(field === 'monthly_sales' ? { monthlySales: value } : {})
    }));
  };
  
  const breakEvenPoint = localBreakEvenData.unit_price > localBreakEvenData.unit_variable_cost 
    ? Math.ceil(localBreakEvenData.fixed_costs / (localBreakEvenData.unit_price - localBreakEvenData.unit_variable_cost))
    : 0;
  
  const breakEvenRevenue = breakEvenPoint * localBreakEvenData.unit_price;
  
  // حفظ البيانات
  const handleSaveData = async () => {
    await handleSave(localBreakEvenData);
  };

  if (loadingBusinesses && businesses.length === 0) {
    return <LoadingSpinner />;
  }

  // إذا لم تكن هناك أعمال تجارية بعد
  if (businesses.length === 0) {
    return <NoBusinessState />;
  }

  return (
    <div className="space-y-6">
      {/* رأس الصفحة مع زر الحفظ */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">تحليل نقطة التعادل</h2>
          <p className="text-muted-foreground">
            حساب وتحليل نقطة التعادل لتحسين القرارات المالية
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
          <select 
            className="border border-input bg-background px-3 py-2 text-sm rounded-md"
            value={selectedBusinessId}
            onChange={(e) => setSelectedBusiness(e.target.value)}
          >
            {businesses.map((business) => (
              <option key={business.id} value={business.id}>
                {business.name}
              </option>
            ))}
          </select>
          
          <Button 
            onClick={handleSaveData} 
            disabled={saving || loading} 
            className="flex items-center gap-2"
          >
            {saving ? (
              <>جاري الحفظ...</>
            ) : (
              <>
                <Save className="h-4 w-4" />
                حفظ بيانات نقطة التعادل
              </>
            )}
          </Button>
        </div>
      </div>

      {/* المحتوى الرئيسي */}
      <Card>
        <CardContent className="pt-6">
          <Tabs
            value={activeTab}
            onValueChange={setActiveTab}
            className="w-full"
          >
            <TabsList className="w-full mb-6">
              <TabsTrigger value="analysis">التحليل الأساسي</TabsTrigger>
              <TabsTrigger value="chart">الرسم البياني</TabsTrigger>
              <TabsTrigger value="sensitivity">تحليل الحساسية</TabsTrigger>
            </TabsList>

            <TabsContent value="analysis" className="space-y-6">
              {loading ? (
                <div className="flex justify-center py-12">
                  <LoadingSpinner size="medium" />
                </div>
              ) : (
                <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                  <div className="xl:col-span-2">
                    <BreakEvenForm 
                      data={localBreakEvenData}
                      onChange={handleFieldChange}
                      loading={saving}
                      formatCurrency={formatBreakEvenValue}
                    />
                  </div>
                  <div className="xl:col-span-1">
                    <BreakEvenStats 
                      breakEvenPoint={breakEvenPoint}
                      breakEvenRevenue={breakEvenRevenue}
                      breakEvenData={localBreakEvenData}
                      formatCurrency={formatBreakEvenValue}
                    />
                  </div>
                </div>
              )}
            </TabsContent>

            <TabsContent value="chart" className="space-y-6">
              {loading ? (
                <div className="flex justify-center py-12">
                  <LoadingSpinner size="medium" />
                </div>
              ) : (
                <BreakEvenChartSection 
                  breakEvenPoint={breakEvenPoint}
                  breakEvenRevenue={breakEvenRevenue}
                  breakEvenData={localBreakEvenData}
                  formatCurrency={formatBreakEvenValue}
                />
              )}
            </TabsContent>

            <TabsContent value="sensitivity" className="space-y-6">
              {loading ? (
                <div className="flex justify-center py-12">
                  <LoadingSpinner size="medium" />
                </div>
              ) : (
                <BreakEvenSensitivityAnalysis 
                  breakEvenPoint={breakEvenPoint}
                  breakEvenRevenue={breakEvenRevenue} 
                  breakEvenData={localBreakEvenData}
                  formatCurrency={formatBreakEvenValue}
                />
              )}
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
};

export default BreakEvenContent;
