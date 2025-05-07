
import React from 'react';
import { CardDescription, CardHeader, CardTitle, Card, CardContent } from "@/components/ui/card";
import { Lightbulb } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

interface MarketAnalysisTipsProps {
  businessName?: string;
}

const MarketAnalysisTips = ({ businessName = "نشاطك التجاري" }: MarketAnalysisTipsProps) => {
  const tips = [
    {
      title: "قم بتحديث بيانات المنافسين بانتظام",
      description: "تغير أوضاع السوق والمنافسين باستمرار. قم بتحديث بيانات المنافسين كل 3-6 أشهر على الأقل."
    },
    {
      title: "جرب سيناريوهات مختلفة للتوقعات",
      description: "استخدم علامة التبويب \"الاتجاهات والتنبؤات\" لاستكشاف سيناريوهات نمو مختلفة للسوق."
    },
    {
      title: "استخدم بيانات السوق لتحسين استراتيجية التسويق",
      description: "وزع ميزانية التسويق بشكل متناسب مع حجم ونمو شرائح السوق المختلفة."
    },
    {
      title: "استغل نقاط ضعف المنافسين",
      description: "تحديد نقاط ضعف المنافسين يمكن أن يساعدك في تمييز نفسك والترويج لنقاط قوتك."
    }
  ];

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center space-x-2 space-x-reverse">
          <Lightbulb className="h-5 w-5 text-primary" />
          <CardTitle>نصائح لتحليل السوق</CardTitle>
        </div>
        <CardDescription>
          كيفية استخدام بيانات السوق لتحسين أداء {businessName}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Alert className="bg-primary/5 border-primary/20">
          <AlertDescription className="text-sm">
            حصتك السوقية وبياناتك التنافسية هي مفتاح لتحسين استراتيجية التسويق وزيادة المبيعات.
          </AlertDescription>
        </Alert>
        
        <div className="space-y-3">
          {tips.map((tip, index) => (
            <div key={index} className="p-3 border rounded-md bg-muted/5 hover:bg-muted/10 transition-colors">
              <h3 className="text-sm font-semibold mb-1">{tip.title}</h3>
              <p className="text-xs text-muted-foreground">{tip.description}</p>
            </div>
          ))}
        </div>
        
        <div className="p-3 bg-blue-50 border border-blue-100 rounded-md">
          <h3 className="text-sm font-semibold text-blue-800 mb-1">النصيحة الرئيسية</h3>
          <p className="text-xs">
            قم بإجراء استطلاعات رأي منتظمة للعملاء للحصول على رؤى حول احتياجاتهم وتفضيلاتهم وآرائهم حول منتجاتك مقارنة بالمنافسين.
          </p>
        </div>
      </CardContent>
    </Card>
  );
};

export default MarketAnalysisTips;
