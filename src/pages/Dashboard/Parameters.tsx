
import React, { useState, useEffect, useCallback, lazy, Suspense } from "react";
import { useAuth } from '@/contexts/AuthContext';
import { toast } from "sonner";

// استيراد المكونات الأساسية
import ParametersHeader from "@/components/Parameters/layout/ParametersHeader";
import ParametersLoadingState from "@/components/Parameters/layout/ParametersLoadingState";
import NoBusinessesState from "@/components/Parameters/layout/NoBusinessesState";
import LoadingSpinner from "@/components/shared/LoadingSpinner";
import FinancialBusinessSelector from "@/components/Financial/FinancialBusinessSelector";

// استيراد الخطافات (Hooks)
import { useBusinessParameters } from '@/hooks/useBusinessParameters';

// تحميل المكونات الكبيرة بشكل كسول
const ParametersContent = lazy(() => import("@/components/Parameters/layout/ParametersContent"));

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

  // التحقق من وجود تغييرات تستدعي الحفظ التلقائي
  const hasChanges = useCallback(() => {
    if (!businessParams) return false;
    
    return (
      businessParams.monthly_units !== formData.monthly_units ||
      businessParams.unit_direct_cost !== formData.unit_direct_cost ||
      businessParams.monthly_fixed_cost !== formData.monthly_fixed_cost ||
      businessParams.profit_margin_percentage !== formData.profit_margin_percentage ||
      businessParams.variable_cost_percentage !== formData.variable_cost_percentage ||
      businessParams.initial_investment !== formData.initial_investment ||
      businessParams.tofu_percentage !== formData.tofu_percentage ||
      businessParams.mofu_percentage !== formData.mofu_percentage ||
      businessParams.bofu_percentage !== formData.bofu_percentage
    );
  }, [businessParams, formData]);

  // تكوين الحفظ التلقائي عند تغيير بيانات النموذج
  useEffect(() => {
    if (autoSaveTimer) {
      clearTimeout(autoSaveTimer);
    }
    
    if (Object.keys(errors).length === 0 && selectedBusinessId && hasChanges()) {
      const timer = setTimeout(() => {
        handleAutoSave();
      }, 5000);
      
      setAutoSaveTimer(timer);
    }
    
    return () => {
      if (autoSaveTimer) {
        clearTimeout(autoSaveTimer);
      }
    };
  }, [formData, errors, selectedBusinessId, hasChanges]);

  // التحقق من وجود أخطاء
  const hasErrors = Object.keys(errors).length > 0;

  // معالجة النقر على زر الحفظ
  const handleSaveClick = async (): Promise<void> => {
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
  const handleAutoSave = async (): Promise<void> => {
    try {
      if (!hasErrors) {
        await handleSave();
        console.log("تم الحفظ التلقائي بنجاح");
      }
    } catch (error) {
      console.error("Failed to auto-save parameters:", error);
    }
  };

  // حالات عرض مختلفة للصفحة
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
      
      {loading ? (
        <ParametersLoadingState />
      ) : (
        <Suspense fallback={<LoadingSpinner size="medium" className="py-12" />}>
          <ParametersContent
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            formData={formData}
            errors={errors}
            setFormData={setFormData}
            updateFormData={updateFormData}
            saving={saving || isSaving}
            hasErrors={hasErrors}
            showSuccess={showSaveSuccess}
            onSave={handleSaveClick}
          />
        </Suspense>
      )}
    </div>
  );
};

export default Parameters;
