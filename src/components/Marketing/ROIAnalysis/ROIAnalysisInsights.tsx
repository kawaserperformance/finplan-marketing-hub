
import React from 'react';
import { Card, CardContent, CardTitle } from "@/components/ui/card";
import { ArrowUpIcon, ArrowDownIcon, TrendingUp, AlertCircle, CheckCircle2 } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

interface ROIAnalysisInsightsProps {
  monthlyROI: number;
  annualSummary: {
    totalBudget: number;
    totalRevenue: number;
    totalProfit: number;
    annualROI: number;
  };
}

const ROIAnalysisInsights = ({ monthlyROI, annualSummary }: ROIAnalysisInsightsProps) => {
  // تحديد حالة الـ ROI (جيد، متوسط، منخفض)
  const getRoiStatus = (roi: number) => {
    if (roi >= 100) return { label: 'ممتاز', color: 'text-green-600', icon: <CheckCircle2 className="h-5 w-5 text-green-600" /> };
    if (roi >= 50) return { label: 'جيد جدًا', color: 'text-green-500', icon: <TrendingUp className="h-5 w-5 text-green-500" /> };
    if (roi >= 20) return { label: 'جيد', color: 'text-blue-500', icon: <TrendingUp className="h-5 w-5 text-blue-500" /> };
    if (roi >= 0) return { label: 'مقبول', color: 'text-amber-500', icon: <AlertCircle className="h-5 w-5 text-amber-500" /> };
    return { label: 'منخفض', color: 'text-red-500', icon: <AlertCircle className="h-5 w-5 text-red-500" /> };
  };
  
  const monthlyStatus = getRoiStatus(monthlyROI);
  const annualStatus = getRoiStatus(annualSummary.annualROI);
  
  // استقراء النتائج والتوصيات
  const getRecommendations = () => {
    if (monthlyROI >= 50) {
      return [
        'الاستمرار في الاستراتيجية الحالية مع زيادة الاستثمار تدريجيًا',
        'استهداف قنوات تسويقية إضافية لتعظيم العائد',
        'توثيق الممارسات الناجحة في الحملات الحالية للاستفادة منها مستقبلًا'
      ];
    } else if (monthlyROI >= 20) {
      return [
        'تحسين أداء الحملات من خلال استهداف أفضل للجمهور',
        'تقييم أداء كل قناة تسويقية وإعادة توزيع الميزانية',
        'اختبار رسائل تسويقية مختلفة لتحديد الأكثر فعالية'
      ];
    } else if (monthlyROI >= 0) {
      return [
        'مراجعة استراتيجية التسويق والتركيز على القنوات ذات الأداء الأفضل',
        'خفض التكاليف في القنوات منخفضة الأداء',
        'تحسين عملية تحويل العملاء المحتملين إلى عملاء فعليين'
      ];
    } else {
      return [
        'إعادة تقييم استراتيجية التسويق بالكامل',
        'التركيز على تحسين معدل التحويل واستهداف شرائح سوقية أكثر ملاءمة',
        'النظر في تقليل ميزانية التسويق مؤقتًا حتى يتم تحسين العائد'
      ];
    }
  };
  
  const recommendations = getRecommendations();
  
  // مقارنة الأداء بمعايير الصناعة
  const getIndustryComparison = () => {
    const averageIndustryROI = 30; // قيمة افتراضية لمتوسط العائد في الصناعة
    const difference = annualSummary.annualROI - averageIndustryROI;
    
    if (difference >= 20) {
      return {
        message: 'أداءك يتفوق على متوسط الصناعة بشكل ملحوظ',
        icon: <ArrowUpIcon className="h-4 w-4 text-green-600" />,
        color: 'text-green-600'
      };
    } else if (difference >= 0) {
      return {
        message: 'أداءك أفضل من متوسط الصناعة',
        icon: <ArrowUpIcon className="h-4 w-4 text-green-500" />,
        color: 'text-green-500'
      };
    } else if (difference >= -20) {
      return {
        message: 'أداءك قريب من متوسط الصناعة',
        icon: <TrendingUp className="h-4 w-4 text-amber-500" />,
        color: 'text-amber-500'
      };
    } else {
      return {
        message: 'أداءك أقل من متوسط الصناعة',
        icon: <ArrowDownIcon className="h-4 w-4 text-red-500" />,
        color: 'text-red-500'
      };
    }
  };
  
  const industryComparison = getIndustryComparison();
  
  // تحليل الفرص والمخاطر
  const opportunities = [
    'استغلال القنوات التسويقية ذات العائد المرتفع لزيادة الاستثمار',
    'استهداف شرائح سوقية جديدة بناءً على بيانات الأداء الحالية',
    'تحسين استراتيجيات التسعير لزيادة هامش الربح'
  ];
  
  const risks = [
    'تغير سلوك المستهلك قد يؤثر على أداء الحملات التسويقية',
    'زيادة المنافسة قد تؤدي إلى ارتفاع تكلفة اكتساب العملاء',
    'تشبع القنوات التسويقية الحالية قد يقلل من فعاليتها مستقبلًا'
  ];

  return (
    <div className="mt-6 space-y-6">
      <Card>
        <CardContent className="pt-6">
          <CardTitle className="text-lg mb-4 flex items-center">
            <TrendingUp className="h-5 w-5 ml-2 text-primary" />
            تحليلات وتوصيات
          </CardTitle>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-base font-medium mb-3">تقييم العائد</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center p-3 border rounded-md">
                  <div className="flex items-center">
                    {monthlyStatus.icon}
                    <span className="mr-2">العائد الشهري</span>
                  </div>
                  <div className="flex items-center">
                    <span className={`font-bold ${monthlyStatus.color}`}>
                      {monthlyROI.toFixed(1)}%
                    </span>
                    <span className={`mr-1 text-sm ${monthlyStatus.color}`}>
                      ({monthlyStatus.label})
                    </span>
                  </div>
                </div>
                
                <div className="flex justify-between items-center p-3 border rounded-md">
                  <div className="flex items-center">
                    {annualStatus.icon}
                    <span className="mr-2">العائد السنوي المتوقع</span>
                  </div>
                  <div className="flex items-center">
                    <span className={`font-bold ${annualStatus.color}`}>
                      {annualSummary.annualROI.toFixed(1)}%
                    </span>
                    <span className={`mr-1 text-sm ${annualStatus.color}`}>
                      ({annualStatus.label})
                    </span>
                  </div>
                </div>
                
                <div className="flex justify-between items-center p-3 border rounded-md">
                  <div className="flex items-center">
                    {industryComparison.icon}
                    <span className="mr-2">مقارنة بمتوسط الصناعة</span>
                  </div>
                  <div className="flex items-center">
                    <span className={`text-sm ${industryComparison.color}`}>
                      {industryComparison.message}
                    </span>
                  </div>
                </div>
              </div>
              
              <div className="mt-5">
                <h3 className="text-base font-medium mb-2">الفرص</h3>
                <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                  {opportunities.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </div>
              
              <div className="mt-4">
                <h3 className="text-base font-medium mb-2">المخاطر</h3>
                <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                  {risks.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
            
            <div>
              <h3 className="text-base font-medium mb-3">التوصيات</h3>
              <Alert className={`mb-4 ${monthlyROI >= 50 ? 'bg-green-50' : monthlyROI >= 20 ? 'bg-blue-50' : monthlyROI >= 0 ? 'bg-amber-50' : 'bg-red-50'}`}>
                <CheckCircle2 className="h-4 w-4" />
                <AlertTitle>ملاحظة عامة</AlertTitle>
                <AlertDescription>
                  {monthlyROI >= 50 ? 'العائد على الاستثمار التسويقي ممتاز، استمر في الاستراتيجية الحالية وابحث عن فرص للتوسع.' :
                   monthlyROI >= 20 ? 'العائد على الاستثمار التسويقي جيد، لكن يمكن تحسينه من خلال تحليل أداء القنوات وتحسين الاستهداف.' :
                   monthlyROI >= 0 ? 'العائد على الاستثمار التسويقي مقبول، لكنه يحتاج إلى تحسينات جوهرية لتعظيم العائد.' :
                   'العائد على الاستثمار التسويقي منخفض، تحتاج إلى مراجعة وتعديل جذري للاستراتيجية التسويقية.'}
                </AlertDescription>
              </Alert>
              
              <div className="space-y-3">
                {recommendations.map((recommendation, index) => (
                  <div key={index} className="p-3 border rounded-md flex">
                    <div className="ml-3 mt-1 flex-shrink-0">
                      <div className="bg-primary text-white w-6 h-6 rounded-full flex items-center justify-center text-xs">
                        {index + 1}
                      </div>
                    </div>
                    <div>
                      <p className="text-sm">{recommendation}</p>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-5 p-4 border rounded-md bg-muted/10">
                <h3 className="text-base font-medium mb-2">تحليل حساسية</h3>
                <p className="text-sm text-muted-foreground mb-3">
                  تأثير التغييرات في الميزانية على العائد المتوقع:
                </p>
                
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span>زيادة الميزانية بنسبة 20%</span>
                    <span className="font-medium text-green-600">
                      {(monthlyROI * 0.95).toFixed(1)}% (ROI)
                    </span>
                  </div>
                  
                  <div className="flex justify-between text-sm">
                    <span>زيادة الميزانية بنسبة 10%</span>
                    <span className="font-medium text-green-600">
                      {(monthlyROI * 0.98).toFixed(1)}% (ROI)
                    </span>
                  </div>
                  
                  <div className="flex justify-between text-sm">
                    <span>تخفيض الميزانية بنسبة 10%</span>
                    <span className="font-medium text-amber-600">
                      {(monthlyROI * 1.02).toFixed(1)}% (ROI)
                    </span>
                  </div>
                  
                  <div className="flex justify-between text-sm">
                    <span>تخفيض الميزانية بنسبة 20%</span>
                    <span className="font-medium text-amber-600">
                      {(monthlyROI * 1.05).toFixed(1)}% (ROI)
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ROIAnalysisInsights;
