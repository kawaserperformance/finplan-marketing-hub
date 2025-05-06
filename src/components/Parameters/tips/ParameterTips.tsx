
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Lightbulb, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface ParameterTip {
  title: string;
  description: string;
  link?: {
    url: string;
    label: string;
  };
}

interface ParameterTipsProps {
  activeTab: string;
}

const basicTips: ParameterTip[] = [
  {
    title: "كيف تحسب تكلفة الوحدة المباشرة؟",
    description: "قم بحساب جميع التكاليف المرتبطة مباشرة بإنتاج أو شراء وحدة واحدة من المنتج أو الخدمة، مثل المواد الخام والعمالة المباشرة.",
    link: {
      url: "https://www.investopedia.com/terms/d/directcost.asp",
      label: "قراءة المزيد حول التكاليف المباشرة"
    }
  },
  {
    title: "ما هي التكاليف الثابتة؟",
    description: "التكاليف الثابتة هي التي تظل ثابتة بغض النظر عن حجم الإنتاج أو المبيعات، مثل الإيجار ورواتب الموظفين الدائمين والتأمين."
  },
  {
    title: "كيفية تحديد هامش الربح المناسب",
    description: "اختر هامش ربح يضمن تنافسية منتجك في السوق مع الحفاظ على ربحية كافية. ابحث عن متوسط هوامش الربح في قطاعك."
  }
];

const marketingTips: ParameterTip[] = [
  {
    title: "أهمية توزيع ميزانية القمع التسويقي",
    description: "توزيع الميزانية المتوازن على مراحل القمع التسويقي يساعد في تحسين معدلات التحويل وجذب العملاء المناسبين."
  },
  {
    title: "متى تزيد ميزانية TOFU؟",
    description: "زِد ميزانية أعلى القمع عندما تحتاج لزيادة الوعي بعلامتك التجارية أو عند إطلاق منتج جديد في السوق."
  },
  {
    title: "متى تركز على BOFU؟",
    description: "ركز على أسفل القمع عندما يكون لديك قاعدة عملاء محتملين كبيرة تحتاج إلى تحويلها إلى عملاء فعليين."
  }
];

export const ParameterTips = ({ activeTab }: ParameterTipsProps) => {
  const tips = activeTab === "basic" ? basicTips : marketingTips;

  return (
    <Card className="h-full">
      <CardHeader className="pb-2">
        <div className="flex items-center space-x-2 space-x-reverse">
          <Lightbulb className="h-5 w-5 text-yellow-500" />
          <CardTitle className="text-lg">نصائح وإرشادات</CardTitle>
        </div>
        <CardDescription>
          تعرف على أفضل الممارسات لتحديد المعلمات بشكل صحيح
        </CardDescription>
      </CardHeader>
      <CardContent className="pt-2">
        <div className="space-y-4">
          {tips.map((tip, index) => (
            <div key={index} className="p-3 border rounded-lg bg-muted/10">
              <h3 className="font-semibold text-sm mb-1">{tip.title}</h3>
              <p className="text-sm text-muted-foreground">{tip.description}</p>
              {tip.link && (
                <div className="mt-2">
                  <Button 
                    variant="link" 
                    size="sm" 
                    className="p-0 h-auto text-xs text-primary flex items-center"
                    asChild
                  >
                    <a href={tip.link.url} target="_blank" rel="noopener noreferrer">
                      {tip.link.label}
                      <ExternalLink className="h-3 w-3 mr-1" />
                    </a>
                  </Button>
                </div>
              )}
            </div>
          ))}

          {activeTab === "basic" && (
            <Tooltip>
              <TooltipTrigger asChild>
                <div className="p-3 border rounded-lg bg-primary/10 cursor-help">
                  <h3 className="font-semibold text-sm mb-1">هل تعلم؟</h3>
                  <p className="text-sm">زيادة السعر بنسبة 1% يمكن أن تؤدي إلى زيادة الأرباح بنسبة 11% في المتوسط.</p>
                </div>
              </TooltipTrigger>
              <TooltipContent>
                <p>وفقاً لدراسة من McKinsey & Company</p>
              </TooltipContent>
            </Tooltip>
          )}
          
          {activeTab === "marketing" && (
            <div className="p-3 border rounded-lg bg-primary/10">
              <h3 className="font-semibold text-sm mb-1">التوزيع النموذجي للقمع التسويقي</h3>
              <p className="text-sm">الأعمال الجديدة: TOFU 50%, MOFU 30%, BOFU 20%</p>
              <p className="text-sm">الأعمال القائمة: TOFU 30%, MOFU 40%, BOFU 30%</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default ParameterTips;
