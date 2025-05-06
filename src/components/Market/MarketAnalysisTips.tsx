
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Lightbulb } from "lucide-react";

const MarketAnalysisTips = () => {
  const tips = [
    {
      title: "تحديد السوق المستهدف",
      description: "حدد جمهورك المستهدف بدقة من خلال الخصائص الديموغرافية والسلوكية والاحتياجات."
    },
    {
      title: "تحليل المنافسين",
      description: "ادرس منافسيك بعناية لفهم نقاط قوتهم وضعفهم واستراتيجياتهم التسويقية."
    },
    {
      title: "تقدير حجم السوق",
      description: "استخدم بيانات الصناعة والتقارير البحثية لتقدير حجم السوق الإجمالي والمتاح."
    },
    {
      title: "تتبع الاتجاهات",
      description: "راقب اتجاهات السوق والتغيرات في سلوك المستهلك لتكييف استراتيجيتك."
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
          إرشادات مفيدة لتحسين تحليل السوق الخاص بك
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ul className="space-y-4">
          {tips.map((tip, index) => (
            <li key={index} className="border-b pb-3 last:border-0 last:pb-0">
              <h3 className="text-sm font-medium mb-1">{tip.title}</h3>
              <p className="text-sm text-muted-foreground">{tip.description}</p>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
};

export default MarketAnalysisTips;
