
import React from 'react';
import { MarketTrendData, MarketInsight, MarketAnalysis } from './types';
import { Badge } from "@/components/ui/badge";
import { LightbulbIcon, TrendingUp, TrendingDown, LineChart } from 'lucide-react';
import { cn } from '@/lib/utils';

interface MarketInsightGeneratorProps {
  chartData: MarketTrendData[];
  analysis: MarketAnalysis;
}

export const generateMarketInsights = (
  chartData: MarketTrendData[],
  analysis: MarketAnalysis
): MarketInsight[] => {
  const insights: MarketInsight[] = [];
  
  if (!chartData.length) return insights;
  
  // استخراج آخر عنصرين من البيانات لمقارنة الاتجاهات
  const lastYearData = chartData.filter(d => !d.projection).slice(-1)[0];
  const prevYearData = chartData.filter(d => !d.projection).slice(-2)[0];
  
  // تحليل معدل نمو السوق
  if (analysis.growthRate > 15) {
    insights.push({
      type: 'positive',
      message: `نمو سوقي قوي بمعدل ${analysis.growthRate.toFixed(1)}٪ سنوياً`,
      recommendation: 'استثمر في توسيع حصتك السوقية الآن لاستغلال نمو السوق'
    });
  } else if (analysis.growthRate < 5) {
    insights.push({
      type: 'negative',
      message: `معدل نمو السوق منخفض (${analysis.growthRate.toFixed(1)}٪)`,
      recommendation: 'ركز على استراتيجيات لزيادة حصتك السوقية في سوق تنافسي'
    });
  }
  
  // تحليل حصة السوق
  if (analysis.penetrationRate < 10) {
    insights.push({
      type: 'neutral',
      message: `حصتك السوقية منخفضة نسبياً (${analysis.penetrationRate.toFixed(1)}٪)`,
      recommendation: 'هناك مجال كبير للنمو. ادرس استراتيجيات جديدة لجذب عملاء المنافسين'
    });
  } else if (analysis.penetrationRate > 30) {
    insights.push({
      type: 'positive',
      message: `حصة سوقية مرتفعة (${analysis.penetrationRate.toFixed(1)}٪)`,
      recommendation: 'ركز على الحفاظ على العملاء الحاليين وتعزيز ولائهم'
    });
  }
  
  // تحليل معدل النمو السنوي المركب
  if (analysis.cagr > 20) {
    insights.push({
      type: 'positive',
      message: `معدل النمو السنوي المركب ممتاز (${analysis.cagr.toFixed(1)}٪)`,
      recommendation: 'استمر في استراتيجيتك الحالية مع التركيز على تعزيز النمو'
    });
  }
  
  // تحليل المنافسة
  if (analysis.competitiveIndex > 0.7) {
    insights.push({
      type: 'negative',
      message: 'المنافسة في السوق قوية',
      recommendation: 'ركز على تمييز منتجاتك/خدماتك وإيجاد مكانة فريدة في السوق'
    });
  }
  
  return insights;
};

const InsightCard = ({ insight }: { insight: MarketInsight }) => {
  const Icon = insight.type === 'positive' 
    ? TrendingUp 
    : insight.type === 'negative' 
      ? TrendingDown 
      : LineChart;
  
  return (
    <div className="flex items-start p-3 border rounded-md bg-card">
      <div className={cn(
        "text-white p-2 rounded-full mr-3",
        insight.type === 'positive' ? 'bg-green-500' : 
        insight.type === 'negative' ? 'bg-red-500' : 
        'bg-blue-500'
      )}>
        <Icon className="h-4 w-4" />
      </div>
      <div>
        <div className="flex items-center gap-2 mb-1">
          <h4 className="font-medium">{insight.message}</h4>
          <Badge variant={
            insight.type === 'positive' ? 'outline' : 
            insight.type === 'negative' ? 'destructive' : 
            'secondary'
          }>
            {insight.type === 'positive' 
              ? 'إيجابي' 
              : insight.type === 'negative' 
                ? 'تحذيري' 
                : 'محايد'
            }
          </Badge>
        </div>
        {insight.recommendation && (
          <p className="text-sm text-muted-foreground">{insight.recommendation}</p>
        )}
      </div>
    </div>
  );
};

const MarketInsightGenerator = ({ chartData, analysis }: MarketInsightGeneratorProps) => {
  const insights = generateMarketInsights(chartData, analysis);
  
  if (insights.length === 0) {
    return (
      <div className="p-4 border rounded-md bg-muted/20 text-center">
        <p className="text-muted-foreground">لا توجد رؤى كافية لعرضها. يرجى التأكد من توفر بيانات كافية.</p>
      </div>
    );
  }
  
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <LightbulbIcon className="h-5 w-5 text-primary" />
        <h3 className="font-medium">رؤى وتحليلات السوق</h3>
      </div>
      <div className="space-y-3">
        {insights.map((insight, index) => (
          <InsightCard key={index} insight={insight} />
        ))}
      </div>
    </div>
  );
};

export default MarketInsightGenerator;
