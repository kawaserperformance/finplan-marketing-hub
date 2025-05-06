
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Calculator, Settings, HelpCircle } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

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

interface BasicParametersProps {
  formData: BusinessParametersFormData;
  setFormData: React.Dispatch<React.SetStateAction<BusinessParametersFormData>>;
}

const BasicParameters = ({ formData, setFormData }: BasicParametersProps) => {
  return (
    <div className="grid md:grid-cols-2 gap-6">
      <Card>
        <CardHeader>
          <div className="flex items-center space-x-2 space-x-reverse">
            <Calculator className="h-5 w-5 text-primary" />
            <CardTitle>معلمات التكلفة والإنتاج</CardTitle>
          </div>
          <CardDescription>
            تحديد معلمات الإنتاج والتكاليف المباشرة
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <div className="flex items-center">
              <Label htmlFor="monthly_units" className="ml-1">الوحدات الشهرية</Label>
              <Tooltip>
                <TooltipTrigger asChild>
                  <HelpCircle className="h-4 w-4 text-muted-foreground" />
                </TooltipTrigger>
                <TooltipContent>
                  <p className="w-[200px]">عدد الوحدات المتوقع إنتاجها أو بيعها شهرياً</p>
                </TooltipContent>
              </Tooltip>
            </div>
            <Input
              id="monthly_units"
              type="number"
              value={formData.monthly_units}
              onChange={(e) => setFormData({ ...formData, monthly_units: parseInt(e.target.value) || 0 })}
            />
          </div>
          
          <div className="space-y-2">
            <div className="flex items-center">
              <Label htmlFor="unit_direct_cost" className="ml-1">تكلفة الوحدة المباشرة (ريال)</Label>
              <Tooltip>
                <TooltipTrigger asChild>
                  <HelpCircle className="h-4 w-4 text-muted-foreground" />
                </TooltipTrigger>
                <TooltipContent>
                  <p className="w-[200px]">التكلفة المباشرة لإنتاج وحدة واحدة من المنتج أو تقديم الخدمة</p>
                </TooltipContent>
              </Tooltip>
            </div>
            <Input
              id="unit_direct_cost"
              type="number"
              value={formData.unit_direct_cost}
              onChange={(e) => setFormData({ ...formData, unit_direct_cost: parseFloat(e.target.value) || 0 })}
            />
          </div>
          
          <div className="space-y-2">
            <div className="flex items-center">
              <Label htmlFor="monthly_fixed_cost" className="ml-1">التكلفة الثابتة الشهرية (ريال)</Label>
              <Tooltip>
                <TooltipTrigger asChild>
                  <HelpCircle className="h-4 w-4 text-muted-foreground" />
                </TooltipTrigger>
                <TooltipContent>
                  <p className="w-[200px]">التكاليف الثابتة التي لا تتغير بتغير حجم الإنتاج مثل الإيجار والرواتب</p>
                </TooltipContent>
              </Tooltip>
            </div>
            <Input
              id="monthly_fixed_cost"
              type="number"
              value={formData.monthly_fixed_cost}
              onChange={(e) => setFormData({ ...formData, monthly_fixed_cost: parseFloat(e.target.value) || 0 })}
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center space-x-2 space-x-reverse">
            <Settings className="h-5 w-5 text-primary" />
            <CardTitle>معلمات الربحية والاستثمار</CardTitle>
          </div>
          <CardDescription>
            تحديد معلمات الربحية والاستثمار والتكاليف المتغيرة
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <div className="flex items-center">
              <Label htmlFor="profit_margin_percentage" className="ml-1">نسبة هامش الربح (%)</Label>
              <Tooltip>
                <TooltipTrigger asChild>
                  <HelpCircle className="h-4 w-4 text-muted-foreground" />
                </TooltipTrigger>
                <TooltipContent>
                  <p className="w-[200px]">النسبة المئوية للربح المستهدف من سعر البيع</p>
                </TooltipContent>
              </Tooltip>
            </div>
            <Input
              id="profit_margin_percentage"
              type="number"
              min="0"
              max="100"
              value={formData.profit_margin_percentage}
              onChange={(e) => {
                const value = parseFloat(e.target.value);
                setFormData({ 
                  ...formData, 
                  profit_margin_percentage: value > 100 ? 100 : value < 0 ? 0 : value || 0
                });
              }}
            />
          </div>
          
          <div className="space-y-2">
            <div className="flex items-center">
              <Label htmlFor="variable_cost_percentage" className="ml-1">نسبة التكاليف المتغيرة (%)</Label>
              <Tooltip>
                <TooltipTrigger asChild>
                  <HelpCircle className="h-4 w-4 text-muted-foreground" />
                </TooltipTrigger>
                <TooltipContent>
                  <p className="w-[200px]">نسبة التكاليف التي تتغير مع حجم المبيعات مثل العمولات</p>
                </TooltipContent>
              </Tooltip>
            </div>
            <Input
              id="variable_cost_percentage"
              type="number"
              min="0"
              max="100"
              value={formData.variable_cost_percentage}
              onChange={(e) => {
                const value = parseFloat(e.target.value);
                setFormData({ 
                  ...formData, 
                  variable_cost_percentage: value > 100 ? 100 : value < 0 ? 0 : value || 0
                });
              }}
            />
          </div>
          
          <div className="space-y-2">
            <div className="flex items-center">
              <Label htmlFor="initial_investment" className="ml-1">الاستثمار الأولي (ريال)</Label>
              <Tooltip>
                <TooltipTrigger asChild>
                  <HelpCircle className="h-4 w-4 text-muted-foreground" />
                </TooltipTrigger>
                <TooltipContent>
                  <p className="w-[200px]">رأس المال المستثمر لبدء النشاط التجاري</p>
                </TooltipContent>
              </Tooltip>
            </div>
            <Input
              id="initial_investment"
              type="number"
              value={formData.initial_investment}
              onChange={(e) => setFormData({ ...formData, initial_investment: parseFloat(e.target.value) || 0 })}
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default BasicParameters;
