
import React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { MarketAnalysis } from './types';
import { TrendingUp, Eye, PieChart, BarChart } from 'lucide-react';

interface AnalyticsCardsProps {
  analysis: MarketAnalysis;
}

const formatNumber = (num: number): string => {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + ' مليون';
  } else if (num >= 1000) {
    return (num / 1000).toFixed(1) + ' ألف';
  }
  return num.toFixed(0);
};

const AnalyticsCards = ({ analysis }: AnalyticsCardsProps) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <Card>
        <CardContent className="pt-6">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm text-muted-foreground mb-1">معدل النمو السنوي المركب</p>
              <h4 className={`text-2xl font-bold ${analysis.cagr > 15 ? 'text-green-600' : analysis.cagr > 5 ? 'text-primary' : 'text-amber-600'}`}>
                {analysis.cagr.toFixed(1)}%
              </h4>
            </div>
            <div className={`p-2 rounded-lg ${analysis.cagr > 15 ? 'bg-green-100' : analysis.cagr > 5 ? 'bg-primary/10' : 'bg-amber-100'}`}>
              <TrendingUp className={`h-5 w-5 ${analysis.cagr > 15 ? 'text-green-600' : analysis.cagr > 5 ? 'text-primary' : 'text-amber-600'}`} />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="pt-6">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm text-muted-foreground mb-1">حجم السوق المحتمل</p>
              <h4 className="text-2xl font-bold text-primary">
                {formatNumber(analysis.marketPotential)}
              </h4>
            </div>
            <div className="p-2 rounded-lg bg-primary/10">
              <Eye className="h-5 w-5 text-primary" />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="pt-6">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm text-muted-foreground mb-1">معدل اختراق السوق</p>
              <h4 className={`text-2xl font-bold ${analysis.penetrationRate > 20 ? 'text-green-600' : analysis.penetrationRate > 10 ? 'text-primary' : 'text-amber-600'}`}>
                {analysis.penetrationRate.toFixed(1)}%
              </h4>
            </div>
            <div className={`p-2 rounded-lg ${analysis.penetrationRate > 20 ? 'bg-green-100' : analysis.penetrationRate > 10 ? 'bg-primary/10' : 'bg-amber-100'}`}>
              <PieChart className={`h-5 w-5 ${analysis.penetrationRate > 20 ? 'text-green-600' : analysis.penetrationRate > 10 ? 'text-primary' : 'text-amber-600'}`} />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="pt-6">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-sm text-muted-foreground mb-1">مؤشر المنافسة</p>
              <h4 className={`text-2xl font-bold ${analysis.competitiveIndex < 0.3 ? 'text-green-600' : analysis.competitiveIndex < 0.7 ? 'text-primary' : 'text-red-600'}`}>
                {(analysis.competitiveIndex * 10).toFixed(1)}
              </h4>
            </div>
            <div className={`p-2 rounded-lg ${analysis.competitiveIndex < 0.3 ? 'bg-green-100' : analysis.competitiveIndex < 0.7 ? 'bg-primary/10' : 'bg-red-100'}`}>
              <BarChart className={`h-5 w-5 ${analysis.competitiveIndex < 0.3 ? 'text-green-600' : analysis.competitiveIndex < 0.7 ? 'text-primary' : 'text-red-600'}`} />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AnalyticsCards;
