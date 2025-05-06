import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useAuth } from '@/contexts/AuthContext';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AlertTriangle } from "lucide-react";
import { toast } from "sonner";

// Custom hooks
import { useBusinessParameters } from '@/hooks/useBusinessParameters';

// Components
import { BasicParameters, ParameterAnalysis, MarketingFunnel } from '@/components/Parameters';
import FinancialBusinessSelector from "@/components/Financial/FinancialBusinessSelector";

const Parameters = () => {
  const { user } = useAuth();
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

  // التحقق من وجود أخطاء
  const hasErrors = Object.keys(errors).length > 0;

  // معالجة النقر على زر الحفظ
  const handleSaveClick = async () => {
    try {
      await handleSave();
    } catch (error) {
      console.error("Failed to save parameters:", error);
      toast.error("حدث خطأ أثناء حفظ المعلمات");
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
        businesses={businesses} 
        selectedBusinessId={selectedBusinessId} 
        onSelect={setSelectedBusinessId}
        titleText="اختر النشاط التجاري"
        descriptionText="اختر النشاط التجاري لعرض وإدارة المعلمات الحسابية"
      />

      {loading ? (
        <ParametersLoadingState />
      ) : (
        <TooltipProvider>
          <Tabs defaultValue="basic">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="basic">معلمات أساسية</TabsTrigger>
              <TabsTrigger value="marketing">معلمات التسويق</TabsTrigger>
            </TabsList>
            
            <TabsContent value="basic">
              <BasicParameters 
                formData={formData} 
                errors={errors}
                setFormData={setFormData}
                updateFormData={updateFormData}
              />
              <ParameterAnalysis formData={formData} />
            </TabsContent>
            
            <TabsContent value="marketing">
              <MarketingFunnel 
                formData={formData} 
                errors={errors}
                setFormData={setFormData}
                updateFormData={updateFormData}
              />
            </TabsContent>
          </Tabs>

          <SaveParametersCard 
            saving={saving} 
            hasErrors={hasErrors} 
            onSave={handleSaveClick} 
          />
        </TooltipProvider>
      )}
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
const SaveParametersCard = ({ saving, hasErrors, onSave }: { 
  saving: boolean; 
  hasErrors: boolean; 
  onSave: () => Promise<void>;
}) => (
  <Card className="mt-6">
    <CardFooter className="flex justify-between pt-6">
      {hasErrors && (
        <div className="flex items-center text-amber-600">
          <AlertTriangle className="h-5 w-5 mr-1" />
          <span>الرجاء تصحيح الأخطاء قبل حفظ المعلمات</span>
        </div>
      )}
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
          'حفظ المعلمات الحسابية'
        )}
      </Button>
    </CardFooter>
  </Card>
);

export default Parameters;
