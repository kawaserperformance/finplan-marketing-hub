
import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { MegaphoneIcon } from "lucide-react";

interface MarketingBudgetProps {
  budget: number;
  adCostPercentage: number;
  tofuPercentage: number;
  mofuPercentage: number;
  bofuPercentage: number;
  onBudgetChange: (value: number) => void;
  onAdCostPercentageChange: (value: number) => void;
  onFunnelPercentageChange: (stage: string, value: number) => void;
}

interface FunnelStage {
  id: string;
  name: string;
  description: string;
  percentage: number;
}

const MarketingBudget = ({
  budget,
  adCostPercentage,
  tofuPercentage,
  mofuPercentage,
  bofuPercentage,
  onBudgetChange,
  onAdCostPercentageChange,
  onFunnelPercentageChange,
}: MarketingBudgetProps) => {
  
  const funnelStages: FunnelStage[] = [
    { id: 'tofu', name: 'أعلى القمع (TOFU)', description: 'زيادة الوعي وجذب العملاء المحتملين', percentage: tofuPercentage },
    { id: 'mofu', name: 'منتصف القمع (MOFU)', description: 'تنمية العلاقة مع العملاء المحتملين وتثقيفهم', percentage: mofuPercentage },
    { id: 'bofu', name: 'أسفل القمع (BOFU)', description: 'تحويل العملاء المحتملين إلى عملاء فعليين', percentage: bofuPercentage },
  ];
  
  const calculateFunnelBudget = (percentage: number) => {
    return (budget * percentage) / 100;
  };
  
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center space-x-2 space-x-reverse">
          <MegaphoneIcon className="h-5 w-5 text-primary" />
          <CardTitle>ميزانية التسويق</CardTitle>
        </div>
        <CardDescription>
          حدد ميزانية التسويق الشهرية ونسبة تكلفة الإعلان
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="budget">ميزانية التسويق الشهرية (بالريال)</Label>
            <Input
              id="budget"
              type="number"
              value={budget}
              onChange={(e) => onBudgetChange(parseFloat(e.target.value) || 0)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="ad_cost_percentage">نسبة تكلفة الإعلان من المبيعات (%)</Label>
            <Input
              id="ad_cost_percentage"
              type="number"
              min="0"
              max="100"
              value={adCostPercentage}
              onChange={(e) => {
                const value = parseFloat(e.target.value);
                onAdCostPercentageChange(value > 100 ? 100 : value < 0 ? 0 : value || 0);
              }}
            />
          </div>

          <Separator className="my-4" />
          
          <div>
            <h3 className="text-md font-semibold mb-2">توزيع القمع التسويقي</h3>
            <p className="text-sm text-muted-foreground mb-4">توزيع الميزانية على مراحل القمع التسويقي المختلفة</p>
            
            <div className="space-y-4">
              {funnelStages.map(stage => (
                <div key={stage.id} className="space-y-2">
                  <div className="flex justify-between">
                    <Label htmlFor={stage.id}>{stage.name}</Label>
                    <span>{stage.percentage}%</span>
                  </div>
                  <Input
                    id={stage.id}
                    type="range"
                    min="0"
                    max="100"
                    value={stage.percentage}
                    className="h-2 cursor-pointer"
                    onChange={(e) => onFunnelPercentageChange(stage.id, parseInt(e.target.value))}
                  />
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>{stage.description}</span>
                    <span>{calculateFunnelBudget(stage.percentage).toLocaleString()} ريال</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default MarketingBudget;
