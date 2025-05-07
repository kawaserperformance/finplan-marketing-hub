
import { useEffect, useState } from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { AlertCircle, CheckCircle, Info } from "lucide-react";
import { MarketTrendData, MarketAnalysis, MarketInsight } from './types';
import { Badge } from "@/components/ui/badge";

interface MarketInsightGeneratorProps {
  chartData: MarketTrendData[];
  analysis?: MarketAnalysis;
}

const MarketInsightGenerator = ({ chartData, analysis }: MarketInsightGeneratorProps) => {
  const [insights, setInsights] = useState<MarketInsight[]>([]);
  
  useEffect(() => {
    if (!chartData.length) return;
    
    // Generate insights based on data
    const generatedInsights: MarketInsight[] = [];
    
    // Check market growth rate
    if (analysis) {
      if (analysis.cagr > 10) {
        generatedInsights.push({
          type: 'positive',
          message: 'السوق في حالة نمو سريع مع معدل نمو سنوي مركب يتجاوز 10%',
          recommendation: 'فرصة للاستثمار في توسيع حصتك السوقية وبناء قدرات جديدة'
        });
      } else if (analysis.cagr < 2) {
        generatedInsights.push({
          type: 'negative',
          message: 'معدل نمو السوق بطيء (أقل من 2%)',
          recommendation: 'التركيز على تحسين الكفاءة وزيادة حصتك السوقية بدلاً من الاعتماد على نمو السوق'
        });
      }
      
      // Check market penetration
      if (analysis.penetrationRate < 10) {
        generatedInsights.push({
          type: 'neutral',
          message: 'معدل اختراق السوق منخفض (أقل من 10%)',
          recommendation: 'فرصة للتوسع والنمو في السوق الحالي'
        });
      } else if (analysis.penetrationRate > 30) {
        generatedInsights.push({
          type: 'positive',
          message: 'حصة سوقية كبيرة (أكثر من 30%)',
          recommendation: 'الحفاظ على المكانة الرائدة من خلال الابتكار والتميز في خدمة العملاء'
        });
      }
      
      // Check share growth vs market growth
      if (analysis.shareGrowth > analysis.growthRate + 5) {
        generatedInsights.push({
          type: 'positive',
          message: 'معدل نمو الحصة السوقية أعلى من معدل نمو السوق',
          recommendation: 'استمر في الاستراتيجية الحالية مع تحسينات تدريجية'
        });
      } else if (analysis.shareGrowth < analysis.growthRate) {
        generatedInsights.push({
          type: 'negative',
          message: 'معدل نمو الحصة السوقية أقل من معدل نمو السوق',
          recommendation: 'مراجعة الاستراتيجية التسويقية وزيادة الاستثمار في تطوير المنتجات'
        });
      }
      
      // Competitive landscape
      if (analysis.competitiveIndex > 0.7) {
        generatedInsights.push({
          type: 'negative',
          message: 'مؤشر المنافسة مرتفع في السوق',
          recommendation: 'التركيز على التمايز والقيمة المقدمة للعملاء بدلاً من المنافسة السعرية'
        });
      } else if (analysis.competitiveIndex < 0.3) {
        generatedInsights.push({
          type: 'positive',
          message: 'مؤشر المنافسة منخفض، مما يشير إلى فرصة جيدة للنمو',
          recommendation: 'استغلل الفرصة للتوسع السريع قبل دخول منافسين جدد'
        });
      }
    }
    
    // Add general insights for all cases
    const recentData = chartData.slice(-3);
    const isGrowing = recentData.length > 1 && 
      recentData[recentData.length - 1].marketSize > recentData[0].marketSize;
      
    if (isGrowing) {
      generatedInsights.push({
        type: 'neutral',
        message: 'يظهر تحليل البيانات نمواً مستمراً في حجم السوق',
        recommendation: 'ضع خططاً للاستفادة من هذا النمو وزيادة حصتك السوقية'
      });
    }
    
    const hasProjections = chartData.some(data => data.projection);
    if (hasProjections) {
      generatedInsights.push({
        type: 'neutral',
        message: 'التوقعات المستقبلية مبنية على افتراضات وقد تختلف عن الواقع',
        recommendation: 'تابع أداء السوق بانتظام وعدل توقعاتك بناءً على المتغيرات الجديدة'
      });
    }
    
    setInsights(generatedInsights.slice(0, 5)); // Limit to top 5 insights
  }, [chartData, analysis]);
  
  return (
    <Card>
      <CardContent className="p-4">
        <h3 className="font-medium mb-3">رؤى وتحليلات السوق</h3>
        
        {insights.length === 0 ? (
          <p className="text-sm text-muted-foreground text-center py-6">
            لا توجد بيانات كافية لعرض الرؤى والتحليلات
          </p>
        ) : (
          <div className="space-y-4">
            {insights.map((insight, index) => (
              <div 
                key={index} 
                className={`p-3 rounded-md ${
                  insight.type === 'positive' ? 'bg-green-50 border border-green-100' :
                  insight.type === 'negative' ? 'bg-red-50 border border-red-100' :
                  'bg-blue-50 border border-blue-100'
                }`}
              >
                <div className="flex items-center gap-2 mb-1">
                  {insight.type === 'positive' ? (
                    <CheckCircle className="h-4 w-4 text-green-600" />
                  ) : insight.type === 'negative' ? (
                    <AlertCircle className="h-4 w-4 text-red-600" />
                  ) : (
                    <Info className="h-4 w-4 text-blue-600" />
                  )}
                  <span className="text-sm font-medium">
                    {insight.message}
                  </span>
                </div>
                {insight.recommendation && (
                  <div className="mr-6 text-xs text-muted-foreground">
                    <Badge 
                      variant="outline" 
                      className={`mb-1 ${
                        insight.type === 'positive' ? 'bg-green-100' :
                        insight.type === 'negative' ? 'bg-red-100' :
                        'bg-blue-100'
                      }`}
                    >
                      توصية
                    </Badge>
                    <p>{insight.recommendation}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default MarketInsightGenerator;
