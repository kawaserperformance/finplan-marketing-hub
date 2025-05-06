
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { BookMarked, DollarSign } from "lucide-react";
import { MarketingFormData } from '@/types/marketing';
import BudgetDerivedInfo from './BudgetDerivedInfo';
import { FunnelDistributionChart } from '@/components/Marketing/FunnelDistributionChart';

interface StrategyOption {
  id: string;
  name: string;
  data: MarketingFormData;
}

interface MarketingStrategyComparisonProps {
  currentStrategy: MarketingFormData;
}

const MarketingStrategyComparison = ({ currentStrategy }: MarketingStrategyComparisonProps) => {
  // استراتيجيات تجريبية للمقارنة
  const defaultStrategies: StrategyOption[] = [
    {
      id: 'default',
      name: 'الاستراتيجية الحالية',
      data: currentStrategy,
    },
    {
      id: 'aggressive',
      name: 'استراتيجية هجومية',
      data: {
        ...currentStrategy,
        budget: currentStrategy.budget * 1.5,
        ad_cost_percentage: Math.min(currentStrategy.ad_cost_percentage * 1.3, 30),
        tofu_percentage: 60,
        mofu_percentage: 20,
        bofu_percentage: 20,
      }
    },
    {
      id: 'balanced',
      name: 'استراتيجية متوازنة',
      data: {
        ...currentStrategy,
        budget: currentStrategy.budget * 1.2,
        ad_cost_percentage: currentStrategy.ad_cost_percentage * 1.1,
        tofu_percentage: 40,
        mofu_percentage: 30,
        bofu_percentage: 30,
      }
    },
    {
      id: 'conservative',
      name: 'استراتيجية متحفظة',
      data: {
        ...currentStrategy,
        budget: currentStrategy.budget * 0.8,
        ad_cost_percentage: Math.max(currentStrategy.ad_cost_percentage * 0.9, 5),
        tofu_percentage: 30,
        mofu_percentage: 30,
        bofu_percentage: 40,
      }
    }
  ];

  const [strategies] = useState<StrategyOption[]>(defaultStrategies);
  const [selectedTabId, setSelectedTabId] = useState<string>('default');

  // حساب الإيرادات المتوقعة
  const calculateExpectedRevenue = (budget: number, adCostPercentage: number): number => {
    return adCostPercentage > 0 ? (budget * 100) / adCostPercentage : 0;
  };

  // حساب ROI التقديري (20% ربح من الإيرادات)
  const calculateEstimatedROI = (budget: number, adCostPercentage: number): number => {
    const revenue = calculateExpectedRevenue(budget, adCostPercentage);
    const profit = revenue * 0.2; // 20% هامش ربح تقديري
    return budget > 0 ? (profit / budget) * 100 : 0;
  };

  return (
    <Card className="mb-6">
      <CardHeader>
        <div className="flex items-center space-x-2 space-x-reverse">
          <BookMarked className="h-5 w-5 text-primary" />
          <CardTitle>مقارنة استراتيجيات التسويق</CardTitle>
        </div>
        <CardDescription>
          مقارنة بين استراتيجيات تسويقية مختلفة لتحديد الأنسب لنشاطك التجاري
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="default" onValueChange={setSelectedTabId}>
          <TabsList className="grid grid-cols-2 md:grid-cols-4 mb-6">
            {strategies.map(strategy => (
              <TabsTrigger key={strategy.id} value={strategy.id}>
                {strategy.name}
              </TabsTrigger>
            ))}
          </TabsList>
          
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>معايير المقارنة</TableHead>
                {strategies.map(strategy => (
                  <TableHead 
                    key={strategy.id} 
                    className={selectedTabId === strategy.id ? 'bg-primary/10' : ''}
                  >
                    {strategy.name}
                  </TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell className="font-medium">ميزانية التسويق الشهرية</TableCell>
                {strategies.map(strategy => (
                  <TableCell 
                    key={strategy.id} 
                    className={selectedTabId === strategy.id ? 'bg-primary/10 font-medium' : ''}
                  >
                    {strategy.data.budget.toLocaleString()} ريال
                  </TableCell>
                ))}
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">نسبة تكاليف الإعلان</TableCell>
                {strategies.map(strategy => (
                  <TableCell 
                    key={strategy.id} 
                    className={selectedTabId === strategy.id ? 'bg-primary/10 font-medium' : ''}
                  >
                    {strategy.data.ad_cost_percentage.toFixed(1)}%
                  </TableCell>
                ))}
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">الإيرادات المتوقعة</TableCell>
                {strategies.map(strategy => (
                  <TableCell 
                    key={strategy.id} 
                    className={selectedTabId === strategy.id ? 'bg-primary/10 font-medium' : ''}
                  >
                    {calculateExpectedRevenue(
                      strategy.data.budget,
                      strategy.data.ad_cost_percentage
                    ).toLocaleString()} ريال
                  </TableCell>
                ))}
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">العائد على الاستثمار التقديري</TableCell>
                {strategies.map(strategy => {
                  const roi = calculateEstimatedROI(
                    strategy.data.budget,
                    strategy.data.ad_cost_percentage
                  );
                  return (
                    <TableCell 
                      key={strategy.id} 
                      className={`${selectedTabId === strategy.id ? 'bg-primary/10 font-medium' : ''} 
                                 ${roi > 100 ? 'text-green-600' : roi > 50 ? 'text-yellow-600' : 'text-red-600'}`}
                    >
                      {roi.toFixed(1)}%
                    </TableCell>
                  );
                })}
              </TableRow>
              <TableRow>
                <TableCell className="font-medium">توزيع مراحل القمع التسويقي</TableCell>
                {strategies.map(strategy => (
                  <TableCell 
                    key={strategy.id} 
                    className={selectedTabId === strategy.id ? 'bg-primary/10 font-medium' : ''}
                  >
                    <div className="flex items-center gap-2 text-xs">
                      <span className="px-2 py-1 bg-primary text-white rounded-sm">TOFU: {strategy.data.tofu_percentage}%</span>
                      <span className="px-2 py-1 bg-secondary text-white rounded-sm">MOFU: {strategy.data.mofu_percentage}%</span>
                      <span className="px-2 py-1 bg-accent rounded-sm">BOFU: {strategy.data.bofu_percentage}%</span>
                    </div>
                  </TableCell>
                ))}
              </TableRow>
            </TableBody>
          </Table>
          
          {strategies.map(strategy => (
            <TabsContent key={strategy.id} value={strategy.id} className="pt-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold mb-3 flex items-center">
                    <DollarSign className="h-4 w-4 ml-1 text-primary" />
                    تفاصيل ميزانية {strategy.name}
                  </h3>
                  <BudgetDerivedInfo 
                    budget={strategy.data.budget} 
                    adCostPercentage={strategy.data.ad_cost_percentage} 
                  />
                </div>
                <div>
                  <h3 className="font-semibold mb-3">توزيع مراحل القمع التسويقي</h3>
                  <div className="h-64">
                    <FunnelDistributionChart 
                      tofuPercentage={strategy.data.tofu_percentage} 
                      mofuPercentage={strategy.data.mofu_percentage} 
                      bofuPercentage={strategy.data.bofu_percentage} 
                      onFunnelPercentageChange={() => {}}
                      readOnly={true}
                    />
                  </div>
                </div>
              </div>
              
              <div className="mt-6 pt-6 border-t flex justify-end">
                <Button variant="outline">تطبيق هذه الاستراتيجية</Button>
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </CardContent>
    </Card>
  );
};

export default MarketingStrategyComparison;
