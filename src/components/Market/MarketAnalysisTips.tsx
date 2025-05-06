
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Lightbulb, ChevronDown, ChevronUp, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";

interface Tip {
  title: string;
  description: string;
  extendedContent?: string;
}

const MarketAnalysisTips = () => {
  const [openTip, setOpenTip] = useState<number | null>(null);
  const [showMore, setShowMore] = useState(false);
  
  const tips: Tip[] = [
    {
      title: "تحديد السوق المستهدف",
      description: "حدد جمهورك المستهدف بدقة من خلال الخصائص الديموغرافية والسلوكية والاحتياجات.",
      extendedContent: "استخدم أدوات بحثية مثل استطلاعات الرأي والمقابلات والبيانات الديموغرافية لإنشاء ملفات تعريفية دقيقة للعملاء. حاول فهم مشاكلهم واحتياجاتهم وتفضيلاتهم لتصميم منتجات وخدمات أفضل لهم."
    },
    {
      title: "تحليل المنافسين",
      description: "ادرس منافسيك بعناية لفهم نقاط قوتهم وضعفهم واستراتيجياتهم التسويقية.",
      extendedContent: "قم بإجراء تحليل SWOT للمنافسين الرئيسيين، وحدد كيفية تمييز نفسك عنهم. راقب استراتيجيات التسعير والمنتجات والترويج والتوزيع الخاصة بهم لتحديد الفجوات في السوق."
    },
    {
      title: "تقدير حجم السوق",
      description: "استخدم بيانات الصناعة والتقارير البحثية لتقدير حجم السوق الإجمالي والمتاح.",
      extendedContent: "قم بتقسيم حجم السوق إلى إجمالي حجم السوق (TAM)، والسوق المتاح (SAM)، والسوق المستهدف (SOM). استخدم مصادر موثوقة للبيانات واستخدم أساليب متعددة للتأكد من دقة تقديراتك."
    },
    {
      title: "تتبع الاتجاهات",
      description: "راقب اتجاهات السوق والتغيرات في سلوك المستهلك لتكييف استراتيجيتك.",
      extendedContent: "تابع المنشورات الصناعية، وحضور المعارض التجارية، والاشتراك في النشرات الإخبارية المتخصصة. تعرف على التطورات التكنولوجية والتغييرات التنظيمية التي قد تؤثر على سوقك."
    },
    {
      title: "تحليل العوامل الخارجية",
      description: "حدد العوامل السياسية والاقتصادية والاجتماعية والتكنولوجية التي تؤثر على صناعتك.",
      extendedContent: "استخدم تحليل PEST (السياسي، الاقتصادي، الاجتماعي، التكنولوجي) لفهم العوامل الخارجية التي قد تؤثر على نجاح عملك. حدد الفرص والتهديدات الناشئة عن هذه العوامل."
    },
    {
      title: "تحليل سلسلة القيمة",
      description: "حدد كيف يمكنك إضافة قيمة في كل مرحلة من مراحل سلسلة القيمة في صناعتك.",
      extendedContent: "قم بتحليل الأنشطة الأساسية والداعمة في سلسلة القيمة الخاصة بك. حدد فرص التحسين وتقليل التكاليف وزيادة التمايز لخلق ميزة تنافسية مستدامة."
    }
  ];

  const visibleTips = showMore ? tips : tips.slice(0, 4);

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
          {visibleTips.map((tip, index) => (
            <li key={index} className="border rounded-md p-3 transition-all hover:bg-muted/30">
              <Collapsible
                open={openTip === index}
                onOpenChange={() => setOpenTip(openTip === index ? null : index)}
              >
                <div className="flex justify-between items-center mb-1">
                  <h3 className="text-sm font-medium">{tip.title}</h3>
                  <CollapsibleTrigger asChild>
                    <Button variant="ghost" size="sm" className="h-7 w-7 p-0">
                      {openTip === index ? (
                        <ChevronUp className="h-4 w-4" />
                      ) : (
                        <ChevronDown className="h-4 w-4" />
                      )}
                    </Button>
                  </CollapsibleTrigger>
                </div>
                <p className="text-sm text-muted-foreground">{tip.description}</p>
                <CollapsibleContent className="mt-2 pt-2 border-t text-sm">
                  {tip.extendedContent}
                </CollapsibleContent>
              </Collapsible>
            </li>
          ))}
        </ul>
      </CardContent>
      <CardFooter className="flex justify-between border-t pt-3">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setShowMore(!showMore)}
          className="text-primary w-full"
        >
          {showMore ? "عرض نصائح أقل" : "عرض المزيد من النصائح"}
        </Button>
        <Button variant="outline" size="sm" className="gap-1">
          <BookOpen className="h-4 w-4" /> موارد تحليل السوق
        </Button>
      </CardFooter>
    </Card>
  );
};

export default MarketAnalysisTips;
