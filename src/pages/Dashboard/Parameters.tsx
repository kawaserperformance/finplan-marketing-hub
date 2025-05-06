
import React, { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useAuth } from '@/contexts/AuthContext';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AlertTriangle, Save, CheckCircle } from "lucide-react";
import { toast } from "sonner";

// Custom hooks
import { useBusinessParameters } from '@/hooks/useBusinessParameters';

// Components
import { BasicParameters, ParameterAnalysis, MarketingFunnel } from '@/components/Parameters';
import FinancialBusinessSelector from "@/components/Financial/FinancialBusinessSelector";
import ParameterProgress from "@/components/Parameters/ParameterProgress";
import ParameterTips from "@/components/Parameters/tips/ParameterTips";
import BreakEvenChart from "@/components/Parameters/analysis/BreakEvenChart";
import CostDistributionChart from "@/components/Parameters/analysis/CostDistributionChart";
import InvestmentReturnChart from "@/components/Parameters/analysis/InvestmentReturnChart";
import MarketingFunnelDiagram from "@/components/Marketing/MarketingFunnelDiagram";
import ParameterPresets from "@/components/Parameters/tools/ParameterPresets";
import { 
  calculateSellingPrice, 
  calculateBreakEvenPoint, 
  calculateMonthlyProfit 
} from "@/utils/parameterCalculations";

const Parameters = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState("basic");
  const [isSaving, setIsSaving] = useState(false);
  const [showSaveSuccess, setShowSaveSuccess] = useState(false);
  const [autoSaveTimer, setAutoSaveTimer] = useState<NodeJS.Timeout | null>(null);
  
  const {
    loading,
    saving,
    businesses,
    selectedBusinessId,
    businessParams,
    formData,
    errors,
    setSelectedBusinessId,
    setFormData,
    updateFormData,
    handleSave
  } = useBusinessParameters(user?.id);

  // Calculated values for charts
  const sellingPrice = calculateSellingPrice(formData.unit_direct_cost, formData.profit_margin_percentage);
  const breakEvenPoint = calculateBreakEvenPoint(
    formData.monthly_fixed_cost,
    formData.unit_direct_cost,
    formData.profit_margin_percentage,
    formData.variable_cost_percentage
  );
  const monthlyProfit = calculateMonthlyProfit(
    formData.monthly_units,
    formData.unit_direct_cost,
    formData.monthly_fixed_cost,
    formData.profit_margin_percentage,
    formData.variable_cost_percentage
  );

  // Setup auto-save when form data changes
  useEffect(() => {
    // Clear previous timer
    if (autoSaveTimer) {
      clearTimeout(autoSaveTimer);
    }
    
    // If there are no errors and we have data, set auto-save timer
    if (Object.keys(errors).length === 0 && selectedBusinessId) {
      const timer = setTimeout(() => {
        // Don't auto-save if nothing has changed
        if (businessParams && 
            businessParams.monthly_units === formData.monthly_units &&
            businessParams.unit_direct_cost === formData.unit_direct_cost &&
            businessParams.monthly_fixed_cost === formData.monthly_fixed_cost &&
            businessParams.profit_margin_percentage === formData.profit_margin_percentage &&
            businessParams.variable_cost_percentage === formData.variable_cost_percentage &&
            businessParams.initial_investment === formData.initial_investment &&
            businessParams.tofu_percentage === formData.tofu_percentage &&
            businessParams.mofu_percentage === formData.mofu_percentage &&
            businessParams.bofu_percentage === formData.bofu_percentage) {
          return;
        }
        
        handleAutoSave();
      }, 5000); // Auto-save after 5 seconds of no changes
      
      setAutoSaveTimer(timer);
    }
    
    return () => {
      if (autoSaveTimer) {
        clearTimeout(autoSaveTimer);
      }
    };
  }, [formData, errors, selectedBusinessId]);

  // التحقق من وجود أخطاء
  const hasErrors = Object.keys(errors).length > 0;

  // معالجة النقر على زر الحفظ
  const handleSaveClick = async () => {
    setIsSaving(true);
    try {
      await handleSave();
      setShowSaveSuccess(true);
      setTimeout(() => setShowSaveSuccess(false), 3000);
    } catch (error) {
      console.error("Failed to save parameters:", error);
      toast.error("حدث خطأ أثناء حفظ المعلمات");
    } finally {
      setIsSaving(false);
    }
  };
  
  // معالجة الحفظ التلقائي
  const handleAutoSave = async () => {
    try {
      if (!hasErrors) {
        await handleSave();
      }
    } catch (error) {
      console.error("Failed to auto-save parameters:", error);
      // Silent fail for auto-save
    }
  };

  if (loading && businesses.length === 0) {
    return <ParametersLoadingState />;
  }

  if (businesses.length === 0) {
    return <NoBusinessesState />;
  }

  return (
    <div className="space-y-6">
      <ParametersHeader />
      
      <FinancialBusinessSelector 
        onSelect={setSelectedBusinessId}
        titleText="اختر النشاط التجاري"
        descriptionText="اختر النشاط التجاري لعرض وإدارة المعلمات الحسابية"
      />
      
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-3">
          {loading ? (
            <ParametersLoadingState />
          ) : (
            <TooltipProvider>
              <Tabs defaultValue="basic" value={activeTab} onValueChange={setActiveTab}>
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="basic" className="text-sm md:text-base">معلمات أساسية</TabsTrigger>
                  <TabsTrigger value="marketing" className="text-sm md:text-base">معلمات التسويق</TabsTrigger>
                </TabsList>
                
                <TabsContent value="basic" className="space-y-6">
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2">
                      <BasicParameters 
                        formData={formData} 
                        errors={errors}
                        setFormData={setFormData}
                        updateFormData={updateFormData}
                      />
                    </div>
                    <div>
                      <div className="space-y-6">
                        <ParameterProgress 
                          formData={formData}
                          errors={errors}
                          activeTab={activeTab}
                        />
                        
                        <ParameterPresets
                          formData={formData}
                          setFormData={setFormData}
                          activeTab={activeTab}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <BreakEvenChart 
                          breakEvenPoint={breakEvenPoint}
                          monthlyUnits={formData.monthly_units}
                          sellingPrice={sellingPrice}
                          unitDirectCost={formData.unit_direct_cost}
                          fixedCost={formData.monthly_fixed_cost}
                        />
                        
                        <CostDistributionChart 
                          monthlyUnits={formData.monthly_units}
                          unitDirectCost={formData.unit_direct_cost}
                          monthlyFixedCost={formData.monthly_fixed_cost}
                          variableCostPercentage={formData.variable_cost_percentage}
                          sellingPrice={sellingPrice}
                        />
                      </div>
                      
                      <div className="mt-6">
                        <InvestmentReturnChart 
                          initialInvestment={formData.initial_investment}
                          monthlyProfit={monthlyProfit}
                          investmentReturn={formData.initial_investment > 0 && monthlyProfit > 0 
                            ? formData.initial_investment / (monthlyProfit * 12) 
                            : 0}
                        />
                      </div>
                    </div>

                    <div className="lg:col-span-1">
                      <ParameterTips activeTab={activeTab} />
                    </div>
                  </div>
                </TabsContent>
                
                <TabsContent value="marketing" className="space-y-6">
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2">
                      <MarketingFunnel 
                        formData={formData} 
                        errors={errors}
                        setFormData={setFormData}
                        updateFormData={updateFormData}
                      />
                    </div>
                    <div>
                      <div className="space-y-6">
                        <ParameterProgress 
                          formData={formData}
                          errors={errors}
                          activeTab={activeTab}
                        />
                        
                        <ParameterPresets
                          formData={formData}
                          setFormData={setFormData}
                          activeTab={activeTab}
                        />
                      </div>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <MarketingFunnelDiagram 
                      tofuPercentage={formData.tofu_percentage}
                      mofuPercentage={formData.mofu_percentage}
                      bofuPercentage={formData.bofu_percentage}
                    />
                    <div className="md:col-span-1 lg:col-span-1">
                      <ParameterTips activeTab={activeTab} />
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </TooltipProvider>
          )}
          
          <SaveParametersCard 
            saving={saving || isSaving} 
            hasErrors={hasErrors}
            showSuccess={showSaveSuccess}
            onSave={handleSaveClick}
          />
        </div>
        
        <div className="lg:col-span-1">
          <ParameterAnalysis formData={formData} />
        </div>
      </div>
    </div>
  );
};

// Component for the header section
const ParametersHeader = () => (
  <div>
    <h1 className="text-3xl font-bold">المعلمات الحسابية</h1>
    <p className="text-muted-foreground mt-2">إدارة المعلمات الحسابية للنشاط التجاري</p>
  </div>
);

// Component for the loading state
const ParametersLoadingState = () => (
  <div className="flex items-center justify-center h-64">
    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
  </div>
);

// Component for when no businesses exist
const NoBusinessesState = () => (
  <Card>
    <CardHeader>
      <CardTitle>لا يوجد أعمال تجارية</CardTitle>
      <CardDescription>
        لا يمكنك إضافة معلمات حسابية حتى تقوم بإنشاء نشاط تجاري أولاً
      </CardDescription>
    </CardHeader>
    <CardContent>
      <Button asChild>
        <a href="/dashboard/new-business">إنشاء نشاط تجاري</a>
      </Button>
    </CardContent>
  </Card>
);

// Component for save parameters card
const SaveParametersCard = ({ saving, hasErrors, showSuccess, onSave }: { 
  saving: boolean; 
  hasErrors: boolean; 
  showSuccess: boolean;
  onSave: () => Promise<void>;
}) => (
  <Card className="mt-6">
    <CardFooter className="flex justify-between pt-6">
      <div className="flex items-center">
        {hasErrors ? (
          <div className="flex items-center text-amber-600">
            <AlertTriangle className="h-5 w-5 mr-1" />
            <span>الرجاء تصحيح الأخطاء قبل حفظ المعلمات</span>
          </div>
        ) : showSuccess ? (
          <div className="flex items-center text-green-600">
            <CheckCircle className="h-5 w-5 mr-1" />
            <span>تم حفظ المعلمات بنجاح</span>
          </div>
        ) : (
          <span className="text-sm text-muted-foreground">
            يتم حفظ التغييرات تلقائيًا بعد 5 ثوانٍ من التوقف عن الكتابة
          </span>
        )}
      </div>
      <Button 
        onClick={onSave} 
        disabled={saving || hasErrors} 
        className="bg-primary text-white"
      >
        {saving ? (
          <>
            <div className="animate-spin rounded-full h-4 w-4 border-t-2 border-b-2 border-white ml-2"></div>
            جاري الحفظ...
          </>
        ) : (
          <>
            <Save className="h-4 w-4 ml-2" />
            حفظ المعلمات
          </>
        )}
      </Button>
    </CardFooter>
  </Card>
);

export default Parameters;
