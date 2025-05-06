
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Settings } from "lucide-react";
import MarketingFunnelDiagram from "@/components/Marketing/MarketingFunnelDiagram";
import { FunnelDistributionChart } from "@/components/Marketing/FunnelDistributionChart";

interface BusinessParametersFormData {
  monthly_units: number;
  unit_direct_cost: number;
  monthly_fixed_cost: number;
  profit_margin_percentage: number;
  variable_cost_percentage: number;
  initial_investment: number;
  tofu_percentage: number;
  mofu_percentage: number;
  bofu_percentage: number;
}

interface MarketingFunnelProps {
  formData: BusinessParametersFormData;
  setFormData: React.Dispatch<React.SetStateAction<BusinessParametersFormData>>;
}

const MarketingFunnel = ({ formData, setFormData }: MarketingFunnelProps) => {
  const updateFunnelPercentage = (stage: string, value: number) => {
    // حساب المجموع الحالي بدون المرحلة المحددة
    const otherStages = ['tofu', 'mofu', 'bofu'].filter(s => s !== stage);
    const currentTotal = otherStages.reduce((acc, s) => acc + formData[`${s}_percentage` as keyof typeof formData] as number, 0);
    
    // التأكد من أن المجموع لا يتجاوز 100%
    const maxAllowed = 100 - currentTotal;
    const newValue = Math.min(value, maxAllowed);
    
    setFormData(prev => ({
      ...prev,
      [`${stage}_percentage`]: newValue
    } as typeof formData));
    
    // تعديل باقي النسب بالتساوي للحفاظ على المجموع 100%
    const remainingPercentage = 100 - (newValue + currentTotal);
    if (remainingPercentage > 0) {
      const perStageAdjustment = remainingPercentage / otherStages.length;
      
      otherStages.forEach(s => {
        setFormData(prev => ({
          ...prev,
          [`${s}_percentage`]: (prev[`${s}_percentage` as keyof typeof formData] as number) + perStageAdjustment
        } as typeof formData));
      });
    }
  };
  
  return (
    <div className="grid md:grid-cols-2 gap-6">
      <Card>
        <CardHeader>
          <div className="flex items-center space-x-2 space-x-reverse">
            <Settings className="h-5 w-5 text-primary" />
            <CardTitle>توزيع القمع التسويقي</CardTitle>
          </div>
          <CardDescription>
            تحديد توزيع ميزانية التسويق على مراحل القمع التسويقي المختلفة
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <div className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between">
                  <Label htmlFor="tofu_percentage">أعلى القمع (TOFU) - زيادة الوعي وجذب العملاء المحتملين</Label>
                  <span>{formData.tofu_percentage}%</span>
                </div>
                <Input
                  id="tofu_percentage"
                  type="range"
                  min="0"
                  max="100"
                  value={formData.tofu_percentage}
                  className="h-2 cursor-pointer"
                  onChange={(e) => updateFunnelPercentage('tofu', parseInt(e.target.value))}
                />
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between">
                  <Label htmlFor="mofu_percentage">منتصف القمع (MOFU) - تنمية العلاقة مع العملاء المحتملين وتثقيفهم</Label>
                  <span>{formData.mofu_percentage}%</span>
                </div>
                <Input
                  id="mofu_percentage"
                  type="range"
                  min="0"
                  max="100"
                  value={formData.mofu_percentage}
                  className="h-2 cursor-pointer"
                  onChange={(e) => updateFunnelPercentage('mofu', parseInt(e.target.value))}
                />
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between">
                  <Label htmlFor="bofu_percentage">أسفل القمع (BOFU) - تحويل العملاء المحتملين إلى عملاء فعليين</Label>
                  <span>{formData.bofu_percentage}%</span>
                </div>
                <Input
                  id="bofu_percentage"
                  type="range"
                  min="0"
                  max="100"
                  value={formData.bofu_percentage}
                  className="h-2 cursor-pointer"
                  onChange={(e) => updateFunnelPercentage('bofu', parseInt(e.target.value))}
                />
              </div>
            </div>

            <div className="p-4 border rounded-md bg-muted/20">
              <h3 className="font-semibold mb-2">توزيع القمع التسويقي</h3>
              <div className="space-y-1">
                <div className="flex justify-between items-center">
                  <div className="flex items-center">
                    <div className="w-4 h-4 bg-primary rounded-sm ml-2"></div>
                    <span>أعلى القمع (TOFU)</span>
                  </div>
                  <span className="font-medium">{formData.tofu_percentage}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 dark:bg-gray-700">
                  <div className="bg-primary h-2 rounded-full" style={{width: `${formData.tofu_percentage}%`}}></div>
                </div>
              </div>
              
              <div className="space-y-1 mt-4">
                <div className="flex justify-between items-center">
                  <div className="flex items-center">
                    <div className="w-4 h-4 bg-secondary rounded-sm ml-2"></div>
                    <span>منتصف القمع (MOFU)</span>
                  </div>
                  <span className="font-medium">{formData.mofu_percentage}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 dark:bg-gray-700">
                  <div className="bg-secondary h-2 rounded-full" style={{width: `${formData.mofu_percentage}%`}}></div>
                </div>
              </div>
              
              <div className="space-y-1 mt-4">
                <div className="flex justify-between items-center">
                  <div className="flex items-center">
                    <div className="w-4 h-4 bg-accent rounded-sm ml-2"></div>
                    <span>أسفل القمع (BOFU)</span>
                  </div>
                  <span className="font-medium">{formData.bofu_percentage}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 dark:bg-gray-700">
                  <div className="bg-accent h-2 rounded-full" style={{width: `${formData.bofu_percentage}%`}}></div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Visual Funnel Chart */}
      <FunnelDistributionChart
        tofuPercentage={formData.tofu_percentage}
        mofuPercentage={formData.mofu_percentage}
        bofuPercentage={formData.bofu_percentage}
        onFunnelPercentageChange={(stage, value) => updateFunnelPercentage(stage, value)}
      />
    </div>
  );
};

export default MarketingFunnel;
