
import { Card, CardContent } from "@/components/ui/card";
import { MarketAnalysis } from "./types";
import { TrendingUp, TrendingDown, Target, BarChart, PieChart } from "lucide-react";

interface AnalyticsCardsProps {
  analysis: MarketAnalysis;
}

const AnalyticsCards = ({ analysis }: AnalyticsCardsProps) => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="h-4 w-4 text-primary" />
            <h3 className="font-medium text-sm">معدل النمو السنوي المركب</h3>
          </div>
          <div className="text-xl font-bold">{analysis.cagr.toFixed(1)}%</div>
          <p className="text-xs text-muted-foreground">
            معدل النمو السنوي المركب للسوق
          </p>
        </CardContent>
      </Card>
      
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center gap-2 mb-2">
            <Target className="h-4 w-4 text-primary" />
            <h3 className="font-medium text-sm">معدل اختراق السوق</h3>
          </div>
          <div className="text-xl font-bold">{analysis.penetrationRate.toFixed(1)}%</div>
          <p className="text-xs text-muted-foreground">
            نسبة حصتك من إجمالي السوق
          </p>
        </CardContent>
      </Card>
      
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center gap-2 mb-2">
            <BarChart className="h-4 w-4 text-primary" />
            <h3 className="font-medium text-sm">حجم السوق المحتمل</h3>
          </div>
          <div className="text-xl font-bold">{(analysis.marketPotential / 1000000).toFixed(1)} مليون</div>
          <p className="text-xs text-muted-foreground">
            تقدير حجم السوق في 3 سنوات
          </p>
        </CardContent>
      </Card>
      
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="h-4 w-4 text-primary" />
            <h3 className="font-medium text-sm">نمو الحصة السوقية</h3>
          </div>
          <div className={`text-xl font-bold ${analysis.shareGrowth > 0 ? 'text-green-600' : 'text-red-600'}`}>
            {analysis.shareGrowth.toFixed(1)}%
          </div>
          <p className="text-xs text-muted-foreground">
            معدل نمو حصتك في السوق
          </p>
        </CardContent>
      </Card>
      
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center gap-2 mb-2">
            <PieChart className="h-4 w-4 text-primary" />
            <h3 className="font-medium text-sm">مؤشر المنافسة</h3>
          </div>
          <div className="text-xl font-bold">
            {analysis.competitiveIndex < 0.3 ? 'منخفض' : 
             analysis.competitiveIndex < 0.7 ? 'متوسط' : 'عالي'}
          </div>
          <p className="text-xs text-muted-foreground">
            مستوى المنافسة في السوق
          </p>
        </CardContent>
      </Card>
    </div>
  );
};

export default AnalyticsCards;
