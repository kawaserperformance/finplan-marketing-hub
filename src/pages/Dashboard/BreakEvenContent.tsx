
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
  
  // استخدام business selector
  const { 
    businesses, 
    selectedBusinessId,
    setSelectedBusiness,
    loading: loadingBusinesses 
  } = useBusinessSelector();
  
  // استخدام Redux API hook
  const {
    breakEvenData: reduxBreakEvenData,
    loading,
    saving,
    handleSave,
    formatBreakEvenValue
  } = useBreakEvenReduxApi(selectedBusinessId || '');
  
  // Prepare safe default data with business_id
  const safeDefaultData = {
    ...defaultBreakEvenData,
    business_id: selectedBusinessId || ''
  };

  // تهيئة الحالة المحلية
  const [localBreakEvenData, setLocalBreakEvenData] = useState(safeDefaultData);
  
  // عندما تتحدث بيانات Redux، نحدث الحالة المحلية
  useEffect(() => {
    if (reduxBreakEvenData) {
      setLocalBreakEvenData(reduxBreakEvenData);
    } else {
      setLocalBreakEvenData({
        ...defaultBreakEvenData,
        business_id: selectedBusinessId || ''
      });
    }
  }, [reduxBreakEvenData, selectedBusinessId]);
  
  // عندما يتغير معرف النشاط التجاري، نحدث business_id في البيانات المحلية
  useEffect(() => {
    if (selectedBusinessId) {
      setLocalBreakEvenData(prevData => ({
        ...prevData,
        business_id: selectedBusinessId
      }));
    }
  }, [selectedBusinessId]);
  
  // التعامل مع تغيير حقول النموذج
  const handleFieldChange = (field: keyof typeof localBreakEvenData, value: number) => {
    setLocalBreakEvenData(prev => {
      const updated = { ...prev, [field]: value };
      
      // تحديث كل من إصدارات camelCase و snake_case
      if (field === 'fixedCosts') updated.fixed_costs = value;
      if (field === 'unitPrice') updated.unit_price = value;
      if (field === 'unitVariableCost') updated.unit_variable_cost = value;
      if (field === 'monthlySales') updated.monthly_sales = value;
      if (field === 'fixed_costs') updated.fixedCosts = value;
      if (field === 'unit_price') updated.unitPrice = value;
      if (field === 'unit_variable_cost') updated.unitVariableCost = value;
      if (field === 'monthly_sales') updated.monthlySales = value;
      
      return updated;
    });
  };
  
  // حساب نقطة التعادل والإيرادات
  const unitPrice = localBreakEvenData?.unitPrice || localBreakEvenData?.unit_price || 0;
  const unitVariableCost = localBreakEvenData?.unitVariableCost || localBreakEvenData?.unit_variable_cost || 0;
  const fixedCosts = localBreakEvenData?.fixedCosts || localBreakEvenData?.fixed_costs || 0;
  
  const breakEvenPoint = unitPrice > unitVariableCost 
    ? Math.ceil(fixedCosts / (unitPrice - unitVariableCost))
    : 0;
  
  const breakEvenRevenue = breakEvenPoint * unitPrice;
  
  // حفظ البيانات
  const handleSaveData = async () => {
    // تأكد من وجود business_id قبل الحفظ
    const dataToSave = {
      ...localBreakEvenData,
      business_id: selectedBusinessId || localBreakEvenData.business_id
    };
    
    await handleSave(dataToSave);
  };

  // حالة التحميل
  if (loadingBusinesses && businesses.length === 0) {
    return <LoadingSpinner />;
  }

  // لا توجد بيانات نشاط تجاري
  if (!businesses || businesses.length === 0) {
    return <NoBusinessState />;
  }

  return (
    <div className="space-y-6">
      {/* رأس الصفحة */}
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
            value={selectedBusinessId || ''}
            onChange={(e) => e.target.value && setSelectedBusiness(e.target.value)}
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

      {/* محتوى الصفحة الرئيسي */}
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
