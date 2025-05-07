
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import MarketShareChart from '@/components/Market/MarketShareChart';

// بيانات تجريبية للعرض على الصفحة الرئيسية
const demoMarketSize = 1500000;
const demoMarketShare = 25;
const demoMarketTrendData = [
  { name: '2022', marketSize: 1000000, yourShare: 150000 },
  { name: '2023', marketSize: 1200000, yourShare: 240000 },
  { name: '2024', marketSize: 1500000, yourShare: 375000 },
  { name: '2025', marketSize: 1800000, yourShare: 540000 }
];

// مكون يعرض نظرة عامة على بيانات السوق
const MarketInsightSection = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <div className="flex flex-col gap-6">
        <Card>
          <CardContent className="pt-6 pb-6">
            <h3 className="text-xl font-bold mb-4 border-r-4 border-primary pr-4">الحصة السوقية والمنافسة</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">حجم السوق الإجمالي</p>
                <p className="text-3xl font-bold">{demoMarketSize.toLocaleString()} ريال</p>
              </div>
              <div className="space-y-2">
                <p className="text-sm text-muted-foreground">متوسط الحصة السوقية للشركات</p>
                <p className="text-3xl font-bold">{demoMarketShare}%</p>
              </div>
            </div>
            <div className="mt-6 space-y-4">
              <div className="p-4 bg-muted/30 rounded-lg">
                <h4 className="font-medium mb-2">نصائح تحليلية:</h4>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                  <li>استهدف زيادة حصتك السوقية بنسبة 5% خلال العام المقبل</li>
                  <li>ركز على الشرائح عالية النمو في قطاع المنتجات الاستهلاكية</li>
                  <li>طور استراتيجية تنافسية مبنية على التمييز في جودة المنتجات</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6 pb-6">
            <h3 className="text-xl font-bold mb-4 border-r-4 border-primary pr-4">تحديات السوق والفرص</h3>
            <div className="space-y-4">
              <div className="p-4 bg-green-50 rounded-lg border border-green-100">
                <h4 className="font-medium text-green-800 mb-1">الفرص المتاحة:</h4>
                <ul className="list-disc list-inside space-y-1 text-green-700">
                  <li>التوسع في قطاع المنتجات الصديقة للبيئة</li>
                  <li>استهداف شريحة العملاء من فئة الشباب</li>
                  <li>تطوير خدمات التوصيل والتجارة الإلكترونية</li>
                </ul>
              </div>
              
              <div className="p-4 bg-amber-50 rounded-lg border border-amber-100">
                <h4 className="font-medium text-amber-800 mb-1">التحديات المحتملة:</h4>
                <ul className="list-disc list-inside space-y-1 text-amber-700">
                  <li>زيادة حدة المنافسة في السوق المستهدف</li>
                  <li>تغير سلوك المستهلكين بعد جائحة كورونا</li>
                  <li>ارتفاع تكاليف المواد الخام والشحن</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="h-full">
        <Card className="h-full flex flex-col">
          <CardContent className="pt-6 flex-1 flex flex-col">
            <h3 className="text-xl font-bold mb-6 border-r-4 border-primary pr-4">الرؤية البصرية للسوق</h3>
            
            <div className="mb-6 flex-1">
              <MarketShareChart marketShare={demoMarketShare} id="market-home-chart" animated={true} />
            </div>
            
            <div className="p-4 bg-blue-50 rounded-lg border border-blue-100 mt-auto">
              <h4 className="font-medium text-blue-800 mb-2">كيف تستفيد من تحليل السوق؟</h4>
              <p className="text-blue-700 text-sm">
                يساعدك فهم السوق المستهدف في اتخاذ قرارات أفضل لنشاطك التجاري، من تحديد المنتجات المناسبة
                إلى تخصيص الميزانيات التسويقية بكفاءة عالية.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default MarketInsightSection;
