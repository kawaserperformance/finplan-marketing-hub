
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Lightbulb, BookOpen, Link2 } from "lucide-react";

const MarketingEducationalTips = () => {
  const marketingTips = [
    {
      id: "tip-1",
      title: "توزيع ميزانية التسويق على مراحل القمع",
      content: (
        <div className="space-y-2">
          <p>يعتمد توزيع الميزانية الأمثل على نوع النشاط التجاري ودورة الشراء:</p>
          <ul className="list-disc mr-5 space-y-1">
            <li><strong>نسبة أعلى لـ TOFU (60%-70%):</strong> مناسب للشركات الناشئة أو المنتجات الجديدة التي تحتاج لزيادة الوعي.</li>
            <li><strong>توزيع متوازن (40%-30%-30%):</strong> مناسب للشركات المستقرة التي تسعى للنمو المتوازن.</li>
            <li><strong>نسبة أعلى لـ BOFU (40%-50%):</strong> مناسب للشركات ذات العلامة التجارية القوية التي تحتاج للتركيز على التحويل.</li>
          </ul>
        </div>
      )
    },
    {
      id: "tip-2",
      title: "اختيار القنوات التسويقية المناسبة",
      content: (
        <div className="space-y-2">
          <p>اختر القنوات بناءً على جمهورك المستهدف ونوع نشاطك:</p>
          <ul className="list-disc mr-5 space-y-1">
            <li><strong>وسائل التواصل الاجتماعي:</strong> مناسبة للمنتجات الاستهلاكية والخدمات الموجهة للأفراد.</li>
            <li><strong>محركات البحث:</strong> فعالة عندما يبحث العملاء بنشاط عن حلول لمشكلاتهم.</li>
            <li><strong>التسويق بالبريد الإلكتروني:</strong> فعال للغاية للتواصل مع العملاء الحاليين وتشجيع الشراء المتكرر.</li>
            <li><strong>التسويق بالمحتوى:</strong> استراتيجية طويلة المدى لبناء السلطة والخبرة في مجالك.</li>
          </ul>
        </div>
      )
    },
    {
      id: "tip-3",
      title: "نسبة تكاليف الإعلان المناسبة",
      content: (
        <div className="space-y-2">
          <p>تختلف نسبة تكاليف الإعلان المثالية حسب القطاع:</p>
          <ul className="list-disc mr-5 space-y-1">
            <li><strong>الشركات الناشئة:</strong> 20%-30% من الإيرادات خلال مرحلة النمو.</li>
            <li><strong>تجارة التجزئة:</strong> 5%-10% من إجمالي الإيرادات.</li>
            <li><strong>الخدمات المهنية:</strong> 2%-5% من إجمالي الإيرادات.</li>
            <li><strong>التجارة الإلكترونية:</strong> 10%-20% من إجمالي الإيرادات.</li>
          </ul>
          <p className="text-sm text-muted-foreground mt-2">ملاحظة: يجب تعديل هذه النسب بناءً على مرحلة النمو والموسمية وأهداف النشاط.</p>
        </div>
      )
    },
    {
      id: "tip-4",
      title: "قياس فعالية استراتيجيتك التسويقية",
      content: (
        <div className="space-y-2">
          <p>اعتمد على المقاييس التالية لتقييم نجاح استراتيجيتك:</p>
          <ul className="list-disc mr-5 space-y-1">
            <li><strong>تكلفة الاستحواذ على العميل (CAC):</strong> إجمالي تكاليف التسويق ÷ عدد العملاء الجدد.</li>
            <li><strong>قيمة العميل مدى الحياة (LTV):</strong> متوسط قيمة الطلب × عدد الطلبات السنوية × متوسط فترة بقاء العميل.</li>
            <li><strong>معدل التحويل:</strong> عدد التحويلات ÷ عدد الزيارات.</li>
            <li><strong>العائد على الإنفاق الإعلاني (ROAS):</strong> الإيرادات المنسوبة للإعلان ÷ تكلفة الإعلان.</li>
          </ul>
          <p className="text-sm font-medium mt-2">النسبة المثالية بين LTV و CAC هي 3:1 على الأقل.</p>
        </div>
      )
    },
    {
      id: "tip-5",
      title: "توصيات لتحسين العائد على الاستثمار التسويقي",
      content: (
        <div className="space-y-2">
          <ul className="list-disc mr-5 space-y-1">
            <li><strong>اختبار A/B:</strong> قم بتجربة رسائل وعروض وصور مختلفة لتحديد أيها أكثر فعالية.</li>
            <li><strong>استهداف دقيق:</strong> ركز على الشرائح الأكثر استجابة لعلامتك التجارية.</li>
            <li><strong>إعادة الاستهداف:</strong> استثمر في حملات إعادة الاستهداف للزوار الذين أظهروا اهتمامًا سابقًا.</li>
            <li><strong>تحسين صفحات الهبوط:</strong> اختبر عناصر مختلفة لزيادة معدل التحويل.</li>
            <li><strong>تطوير المحتوى العضوي:</strong> استثمر في محتوى عالي الجودة للحصول على زيارات عضوية على المدى الطويل.</li>
          </ul>
        </div>
      )
    }
  ];

  const marketingResources = [
    {
      name: "الدليل الشامل للتسويق الرقمي",
      url: "https://hbr.org/topic/marketing"
    },
    {
      name: "استراتيجيات القمع التسويقي الفعالة",
      url: "https://www.hubspot.com/marketing-funnel"
    },
    {
      name: "كيفية حساب العائد على استثمارك التسويقي",
      url: "https://www.investopedia.com/terms/r/returnoninvestment.asp"
    }
  ];

  return (
    <Card className="mb-6">
      <CardHeader>
        <div className="flex items-center space-x-2 space-x-reverse">
          <Lightbulb className="h-5 w-5 text-primary" />
          <CardTitle>نصائح تسويقية</CardTitle>
        </div>
        <CardDescription>
          معلومات وإرشادات لمساعدتك في تحسين استراتيجية التسويق الخاصة بك
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Accordion type="single" collapsible className="w-full">
          {marketingTips.map(tip => (
            <AccordionItem key={tip.id} value={tip.id}>
              <AccordionTrigger>{tip.title}</AccordionTrigger>
              <AccordionContent>
                {tip.content}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
        
        <div className="mt-6 pt-6 border-t">
          <h3 className="font-semibold flex items-center mb-4">
            <BookOpen className="h-4 w-4 ml-1 text-primary" />
            مصادر إضافية
          </h3>
          <div className="space-y-2">
            {marketingResources.map((resource, index) => (
              <div key={index} className="flex items-center">
                <Link2 className="h-4 w-4 ml-2 text-muted-foreground" />
                <a 
                  href={resource.url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-sm hover:text-primary hover:underline"
                >
                  {resource.name}
                </a>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default MarketingEducationalTips;
