
import React, { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Calculator, BarChart2, LineChart, PieChart, FileBarChart, Target, Percent, BrainCircuit } from "lucide-react";
import { useBusinesses } from "@/hooks/useBusinesses";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import BreakevenCalculator from "@/components/Tools/BreakevenCalculator";
import MarketingBudgetPlanner from "@/components/Tools/MarketingBudgetPlanner";
import CompetitorAnalyzer from "@/components/Tools/CompetitorAnalyzer";
import BusinessAdvisor from "@/components/Tools/BusinessAdvisor";
import { useToast } from "@/hooks/use-toast";

const Tools = () => {
  const { businesses, loading } = useBusinesses();
  const { toast } = useToast();
  const [activeTab, setActiveTab] = useState("financial");
  
  const handleToolClick = (toolName: string) => {
    toast({
      title: "تم اختيار الأداة",
      description: `تم فتح أداة ${toolName} بنجاح`,
      duration: 3000,
    });
  };

  const renderToolCard = (
    title: string, 
    description: string, 
    icon: React.ReactNode, 
    onClick: () => void,
    component: React.ReactNode
  ) => {
    return (
      <Card 
        className="overflow-hidden transition-all hover:shadow-md hover:border-primary/50 cursor-pointer h-full" 
        onClick={onClick}
      >
        <CardHeader className="pb-2">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg font-medium">{title}</CardTitle>
            <div className="p-2 bg-primary/10 rounded-full text-primary">{icon}</div>
          </div>
          <CardDescription>{description}</CardDescription>
        </CardHeader>
        <CardContent>
          {component}
        </CardContent>
      </Card>
    );
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-[400px]">
        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (businesses.length === 0) {
    return (
      <div className="p-6">
        <Alert>
          <AlertTitle>لا توجد أعمال تجارية</AlertTitle>
          <AlertDescription>
            يرجى إنشاء نشاط تجاري أولاً للوصول إلى الأدوات المساعدة
            <div className="mt-4">
              <Button variant="outline" asChild>
                <a href="/dashboard/new-business">إنشاء نشاط تجاري جديد</a>
              </Button>
            </div>
          </AlertDescription>
        </Alert>
      </div>
    );
  }

  return (
    <div className="animate-fade-in space-y-6">
      <div className="flex flex-col space-y-2">
        <h2 className="text-2xl md:text-3xl font-bold">الأدوات المساعدة</h2>
        <p className="text-muted-foreground">
          استخدم هذه الأدوات المساعدة لتحليل بيانات نشاطك التجاري واتخاذ قرارات أفضل
        </p>
      </div>

      <Tabs defaultValue="financial" className="w-full" onValueChange={setActiveTab}>
        <TabsList className="w-full grid grid-cols-4 mb-4 bg-muted/30 p-1 rounded-lg">
          <TabsTrigger 
            value="financial" 
            className="text-xs sm:text-sm data-[state=active]:bg-card data-[state=active]:shadow-sm"
          >
            الحاسبات المالية
          </TabsTrigger>
          <TabsTrigger 
            value="marketing" 
            className="text-xs sm:text-sm data-[state=active]:bg-card data-[state=active]:shadow-sm"
          >
            أدوات التسويق
          </TabsTrigger>
          <TabsTrigger 
            value="market" 
            className="text-xs sm:text-sm data-[state=active]:bg-card data-[state=active]:shadow-sm"
          >
            تحليل السوق
          </TabsTrigger>
          <TabsTrigger 
            value="advisor" 
            className="text-xs sm:text-sm data-[state=active]:bg-card data-[state=active]:shadow-sm"
          >
            المساعد الذكي
          </TabsTrigger>
        </TabsList>
        
        <div className="overflow-x-auto">
          <TabsContent value="financial" className="space-y-6 mt-4 min-h-[400px] animate-fade-in">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {renderToolCard(
                "حاسبة نقطة التعادل", 
                "حساب النقطة التي تتعادل فيها الإيرادات مع التكاليف", 
                <Calculator className="h-5 w-5" />,
                () => handleToolClick("حاسبة نقطة التعادل"),
                <BreakevenCalculator />
              )}
              {renderToolCard(
                "حاسبة العائد على الاستثمار", 
                "حساب العائد على الاستثمار للمشاريع المختلفة", 
                <Percent className="h-5 w-5" />,
                () => handleToolClick("حاسبة العائد على الاستثمار"),
                <div className="h-48 flex items-center justify-center">
                  <p className="text-muted-foreground text-center">يتم تحميل حاسبة العائد على الاستثمار...</p>
                </div>
              )}
              {renderToolCard(
                "حاسبة التدفق النقدي", 
                "تقدير التدفقات النقدية المستقبلية", 
                <LineChart className="h-5 w-5" />,
                () => handleToolClick("حاسبة التدفق النقدي"),
                <div className="h-48 flex items-center justify-center">
                  <p className="text-muted-foreground text-center">يتم تحميل حاسبة التدفق النقدي...</p>
                </div>
              )}
              {renderToolCard(
                "مخطط الميزانية", 
                "أداة لتخطيط الميزانية وتتبعها", 
                <BarChart2 className="h-5 w-5" />,
                () => handleToolClick("مخطط الميزانية"),
                <div className="h-48 flex items-center justify-center">
                  <p className="text-muted-foreground text-center">يتم تحميل مخطط الميزانية...</p>
                </div>
              )}
            </div>
          </TabsContent>
          
          <TabsContent value="marketing" className="space-y-6 mt-4 min-h-[400px] animate-fade-in">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {renderToolCard(
                "مخطط الميزانية التسويقية", 
                "توزيع الميزانية على القنوات المختلفة", 
                <PieChart className="h-5 w-5" />,
                () => handleToolClick("مخطط الميزانية التسويقية"),
                <MarketingBudgetPlanner />
              )}
              {renderToolCard(
                "حاسبة تكلفة اكتساب العملاء", 
                "حساب متوسط تكلفة اكتساب عميل جديد", 
                <Calculator className="h-5 w-5" />,
                () => handleToolClick("حاسبة تكلفة اكتساب العملاء"),
                <div className="h-48 flex items-center justify-center">
                  <p className="text-muted-foreground text-center">يتم تحميل حاسبة تكلفة اكتساب العملاء...</p>
                </div>
              )}
              {renderToolCard(
                "مقارنة استراتيجيات التسويق", 
                "مقارنة فعالية الاستراتيجيات المختلفة", 
                <BarChart2 className="h-5 w-5" />,
                () => handleToolClick("مقارنة استراتيجيات التسويق"),
                <div className="h-48 flex items-center justify-center">
                  <p className="text-muted-foreground text-center">يتم تحميل مقارنة استراتيجيات التسويق...</p>
                </div>
              )}
            </div>
          </TabsContent>
          
          <TabsContent value="market" className="space-y-6 mt-4 min-h-[400px] animate-fade-in">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {renderToolCard(
                "محلل المنافسين", 
                "أداة لمقارنة نشاطك بالمنافسين", 
                <Target className="h-5 w-5" />,
                () => handleToolClick("محلل المنافسين"),
                <CompetitorAnalyzer />
              )}
              {renderToolCard(
                "محاكي حصة السوق", 
                "أداة لمحاكاة تأثير استراتيجيات مختلفة على حصتك السوقية", 
                <PieChart className="h-5 w-5" />,
                () => handleToolClick("محاكي حصة السوق"),
                <div className="h-48 flex items-center justify-center">
                  <p className="text-muted-foreground text-center">يتم تحميل محاكي حصة السوق...</p>
                </div>
              )}
              {renderToolCard(
                "محلل توجهات السوق", 
                "لتحليل اتجاهات السوق وتوقع التغيرات", 
                <LineChart className="h-5 w-5" />,
                () => handleToolClick("محلل توجهات السوق"),
                <div className="h-48 flex items-center justify-center">
                  <p className="text-muted-foreground text-center">يتم تحميل محلل توجهات السوق...</p>
                </div>
              )}
            </div>
          </TabsContent>
          
          <TabsContent value="advisor" className="space-y-6 mt-4 min-h-[400px] animate-fade-in">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {renderToolCard(
                "مولد التوصيات", 
                "يقدم توصيات ذكية بناء على البيانات المدخلة", 
                <BrainCircuit className="h-5 w-5" />,
                () => handleToolClick("مولد التوصيات"),
                <BusinessAdvisor />
              )}
              {renderToolCard(
                "محلل الأداء", 
                "يقارن أداء نشاطك بالمعايير القياسية في القطاع", 
                <FileBarChart className="h-5 w-5" />,
                () => handleToolClick("محلل الأداء"),
                <div className="h-48 flex items-center justify-center">
                  <p className="text-muted-foreground text-center">يتم تحميل محلل الأداء...</p>
                </div>
              )}
              {renderToolCard(
                "أداة التشخيص السريع", 
                "لاكتشاف نقاط القوة والضعف في النشاط", 
                <Target className="h-5 w-5" />,
                () => handleToolClick("أداة التشخيص السريع"),
                <div className="h-48 flex items-center justify-center">
                  <p className="text-muted-foreground text-center">يتم تحميل أداة التشخيص السريع...</p>
                </div>
              )}
            </div>
          </TabsContent>
        </div>
      </Tabs>
    </div>
  );
};

export default Tools;
