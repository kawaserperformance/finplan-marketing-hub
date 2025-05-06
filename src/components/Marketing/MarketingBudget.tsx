
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Coins, Percent } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { HelpCircle } from "lucide-react";

interface MarketingBudgetProps {
  budget: number;
  adCostPercentage: number;
  onBudgetChange: (budget: number) => void;
  onAdCostPercentageChange: (percentage: number) => void;
}

const MarketingBudget = ({
  budget,
  adCostPercentage,
  onBudgetChange,
  onAdCostPercentageChange,
}: MarketingBudgetProps) => {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center space-x-2 space-x-reverse">
          <Coins className="h-5 w-5 text-primary" />
          <CardTitle>ميزانية التسويق</CardTitle>
        </div>
        <CardDescription>
          تحديد ميزانية التسويق ونسبة تكاليف الإعلان
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <TooltipProvider>
          <div className="space-y-2">
            <div className="flex items-center">
              <Label htmlFor="budget" className="ml-1">ميزانية التسويق الشهرية (ريال)</Label>
              <Tooltip>
                <TooltipTrigger asChild>
                  <HelpCircle className="h-4 w-4 text-muted-foreground" />
                </TooltipTrigger>
                <TooltipContent>
                  <p className="w-[200px]">المبلغ الذي ستخصصه للتسويق شهرياً</p>
                </TooltipContent>
              </Tooltip>
            </div>
            <Input
              id="budget"
              type="number"
              value={budget}
              onChange={(e) => onBudgetChange(parseFloat(e.target.value) || 0)}
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center">
              <Label htmlFor="adCostPercentage" className="ml-1">نسبة تكاليف الإعلان (%)</Label>
              <Tooltip>
                <TooltipTrigger asChild>
                  <HelpCircle className="h-4 w-4 text-muted-foreground" />
                </TooltipTrigger>
                <TooltipContent>
                  <p className="w-[200px]">النسبة المئوية من إيرادات المبيعات التي ستخصصها للإعلان</p>
                </TooltipContent>
              </Tooltip>
            </div>
            <div className="relative">
              <Input
                id="adCostPercentage"
                type="number"
                min="0"
                max="100"
                value={adCostPercentage}
                onChange={(e) => {
                  const value = parseFloat(e.target.value);
                  onAdCostPercentageChange(
                    value > 100 ? 100 : value < 0 ? 0 : value || 0
                  );
                }}
                className="pl-8"
              />
              <Percent className="absolute left-2 top-2 h-5 w-5 text-muted-foreground" />
            </div>
          </div>
        </TooltipProvider>

        <div className="p-4 border rounded-md bg-muted/20 mt-4">
          <h3 className="font-semibold mb-2">المعلومات المشتقة</h3>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">إجمالي ميزانية التسويق السنوية:</span>
              <span className="font-medium">{(budget * 12).toLocaleString()} ريال</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">متوسط ميزانية التسويق اليومية:</span>
              <span className="font-medium">{(budget / 30).toFixed(2)} ريال</span>
            </div>
            {adCostPercentage > 0 && (
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">الإيرادات المتوقعة (بناءً على نسبة تكاليف الإعلان):</span>
                <span className="font-medium">
                  {adCostPercentage > 0
                    ? ((budget * 100) / adCostPercentage).toLocaleString()
                    : "غير محدد"} ريال
                </span>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default MarketingBudget;
