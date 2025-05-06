
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useAuth } from '@/contexts/AuthContext';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AlertTriangle } from "lucide-react";

// Custom hooks
import { useBusinessParameters } from '@/hooks/useBusinessParameters';

// Components
import BasicParameters from '@/components/Parameters/BasicParameters';
import ParameterAnalysis from '@/components/Parameters/ParameterAnalysis';
import MarketingFunnel from '@/components/Parameters/MarketingFunnel';

const Parameters = () => {
  const { user } = useAuth();
  const {
    loading,
    saving,
    businesses,
    selectedBusinessId,
    formData,
    errors,
    setSelectedBusinessId,
    setFormData,
    updateFormData,
    handleSave
  } = useBusinessParameters(user?.id);

  // التحقق من وجود أخطاء
  const hasErrors = Object.keys(errors).length > 0;

  if (loading && businesses.length === 0) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">المعلمات الحسابية</h1>
        <p className="text-muted-foreground mt-2">إدارة المعلمات الحسابية للنشاط التجاري</p>
      </div>

      {businesses.length === 0 ? (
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
      ) : (
        <>
          <Card>
            <CardHeader className="pb-3">
              <CardTitle>اختر النشاط التجاري</CardTitle>
              <CardDescription>
                اختر النشاط التجاري لعرض وإدارة المعلمات الحسابية
              </CardDescription>
            </CardHeader>
            <CardContent>
              <select
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                value={selectedBusinessId}
                onChange={(e) => setSelectedBusinessId(e.target.value)}
              >
                {businesses.map((business) => (
                  <option key={business.id} value={business.id}>
                    {business.name}
                  </option>
                ))}
              </select>
            </CardContent>
          </Card>

          {loading ? (
            <div className="flex justify-center py-6">
              <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-primary"></div>
            </div>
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

              <Card className="mt-6">
                <CardFooter className="flex justify-between pt-6">
                  {hasErrors && (
                    <div className="flex items-center text-amber-600">
                      <AlertTriangle className="h-5 w-5 mr-1" />
                      <span>الرجاء تصحيح الأخطاء قبل حفظ المعلمات</span>
                    </div>
                  )}
                  <Button 
                    onClick={handleSave} 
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
            </TooltipProvider>
          )}
        </>
      )}
    </div>
  );
};

export default Parameters;
