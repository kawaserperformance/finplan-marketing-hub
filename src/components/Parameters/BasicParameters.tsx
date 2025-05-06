
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Calculator, Settings, HelpCircle, AlertCircle } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { ValidationErrors } from "@/hooks/useBusinessParametersForm";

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
  errors: ValidationErrors;
  setFormData: React.Dispatch<React.SetStateAction<BusinessParametersFormData>>;
  updateFormData?: (name: keyof BusinessParametersFormData, value: number) => void;
}

const BasicParameters = ({ formData, errors, setFormData, updateFormData }: BasicParametersProps) => {
  const handleInputChange = (field: keyof BusinessParametersFormData, value: number) => {
    if (updateFormData) {
      updateFormData(field, value);
    } else {
      setFormData({ ...formData, [field]: value });
    }
  };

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
              onChange={(e) => handleInputChange("monthly_units", parseInt(e.target.value) || 0)}
              className={errors.monthly_units ? "border-red-500" : ""}
            />
            {errors.monthly_units && (
              <div className="flex items-center mt-1 text-red-500 text-sm">
                <AlertCircle className="h-4 w-4 mr-1" />
                <span>{errors.monthly_units}</span>
              </div>
            )}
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
              onChange={(e) => handleInputChange("unit_direct_cost", parseFloat(e.target.value) || 0)}
              className={errors.unit_direct_cost ? "border-red-500" : ""}
            />
            {errors.unit_direct_cost && (
              <div className="flex items-center mt-1 text-red-500 text-sm">
                <AlertCircle className="h-4 w-4 mr-1" />
                <span>{errors.unit_direct_cost}</span>
              </div>
            )}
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
              onChange={(e) => handleInputChange("monthly_fixed_cost", parseFloat(e.target.value) || 0)}
              className={errors.monthly_fixed_cost ? "border-red-500" : ""}
            />
            {errors.monthly_fixed_cost && (
              <div className="flex items-center mt-1 text-red-500 text-sm">
                <AlertCircle className="h-4 w-4 mr-1" />
                <span>{errors.monthly_fixed_cost}</span>
              </div>
            )}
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
                handleInputChange("profit_margin_percentage", value);
              }}
              className={errors.profit_margin_percentage ? "border-red-500" : ""}
            />
            {errors.profit_margin_percentage && (
              <div className="flex items-center mt-1 text-red-500 text-sm">
                <AlertCircle className="h-4 w-4 mr-1" />
                <span>{errors.profit_margin_percentage}</span>
              </div>
            )}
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
                handleInputChange("variable_cost_percentage", value);
              }}
              className={errors.variable_cost_percentage ? "border-red-500" : ""}
            />
            {errors.variable_cost_percentage && (
              <div className="flex items-center mt-1 text-red-500 text-sm">
                <AlertCircle className="h-4 w-4 mr-1" />
                <span>{errors.variable_cost_percentage}</span>
              </div>
            )}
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
              onChange={(e) => handleInputChange("initial_investment", parseFloat(e.target.value) || 0)}
              className={errors.initial_investment ? "border-red-500" : ""}
            />
            {errors.initial_investment && (
              <div className="flex items-center mt-1 text-red-500 text-sm">
                <AlertCircle className="h-4 w-4 mr-1" />
                <span>{errors.initial_investment}</span>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default BasicParameters;
