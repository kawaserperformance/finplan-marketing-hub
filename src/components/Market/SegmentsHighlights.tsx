
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';

// بيانات تجريبية لشرائح العملاء
const segments = [
  {
    id: 1,
    title: "الشباب النشط",
    description: "فئة عمرية 18-34 سنة، مهتمة بالتكنولوجيا والابتكار",
    percentage: 35,
    color: "bg-indigo-500"
  },
  {
    id: 2,
    title: "العائلات الحضرية",
    description: "عائلات في المناطق الحضرية، تبحث عن الجودة والخدمات المتكاملة",
    percentage: 28,
    color: "bg-green-500"
  },
  {
    id: 3,
    title: "المهنيون المتخصصون",
    description: "أصحاب المهن ذات الدخل المرتفع، يبحثون عن منتجات متميزة",
    percentage: 22,
    color: "bg-amber-500"
  },
  {
    id: 4,
    title: "كبار السن",
    description: "فئة عمرية فوق 55 سنة، تبحث عن الراحة والثبات",
    percentage: 15,
    color: "bg-blue-500"
  }
];

const SegmentsHighlights = () => {
  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {segments.map((segment) => (
          <Card key={segment.id} className="hover:shadow-md transition-all duration-300">
            <CardContent className="pt-6">
              <div className="flex items-center gap-4 mb-4">
                <div className={`${segment.color} h-12 w-12 rounded-full flex items-center justify-center text-white font-bold`}>
                  {segment.percentage}%
                </div>
                <h3 className="text-xl font-bold">{segment.title}</h3>
              </div>
              <p className="text-muted-foreground">
                {segment.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="overflow-hidden">
        <div className="flex flex-col md:flex-row">
          <div className="md:w-1/3 p-8 bg-gradient-to-br from-primary/10 to-primary/5">
            <h3 className="text-xl font-bold mb-4">استراتيجيات فعالة لكل شريحة</h3>
            <p className="mb-4 text-muted-foreground">
              يعد تقسيم السوق المستهدف إلى شرائح محددة أحد أهم استراتيجيات التسويق الناجحة. كل شريحة لها خصائصها واحتياجاتها الفريدة.
            </p>
            <div className="hidden md:block border-t border-primary/20 pt-4 mt-4">
              <p className="text-sm">
                المصدر: تحليلات السوق والدراسات المتخصصة 2025
              </p>
            </div>
          </div>
          
          <div className="md:w-2/3 p-8">
            <div className="space-y-6">
              <div>
                <h4 className="font-bold text-primary mb-2">كيف تستهدف شريحة الشباب النشط؟</h4>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                  <li>التركيز على منصات التواصل الاجتماعي، خاصة انستجرام وتيك توك</li>
                  <li>تطوير تجربة مستخدم رقمية سلسة وسريعة الاستجابة</li>
                  <li>تقديم برامج ولاء تعتمد على التكنولوجيا والمكافآت الفورية</li>
                </ul>
              </div>
              
              <div>
                <h4 className="font-bold text-green-600 mb-2">كيف تستهدف شريحة العائلات الحضرية؟</h4>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                  <li>التركيز على قيم الأمان والاستقرار في الرسائل التسويقية</li>
                  <li>تقديم عروض وباقات عائلية تناسب مختلف أفراد الأسرة</li>
                  <li>استهداف منصات التواصل والقنوات التي تركز على محتوى العائلة</li>
                </ul>
              </div>
              
              <div>
                <h4 className="font-bold text-amber-600 mb-2">كيف تستفيد من شريحة المهنيين المتخصصين؟</h4>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                  <li>التركيز على الجودة العالية والتفاصيل الدقيقة في المنتجات</li>
                  <li>استهداف منصات مهنية مثل لينكد إن للتسويق</li>
                  <li>تقديم خدمات مخصصة وشخصية تناسب احتياجاتهم المحددة</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default SegmentsHighlights;
