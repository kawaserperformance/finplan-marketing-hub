
import React from "react";
import { useParameters } from "@/contexts/ParametersContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { PieChart, TrendingUp, ArrowRight } from "lucide-react";
import ParameterInput from "../ParameterInput";

const MarketingParametersTab: React.FC = () => {
  const { formData, errors, updateFormData } = useParameters();
  
  return (
    <div className="space-y-8 animate-fade-in">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="shadow-sm hover:shadow-md transition-all bg-gradient-to-br from-card to-muted/10">
          <CardHeader>
            <CardTitle className="flex items-center text-lg">
              <TrendingUp className="h-5 w-5 mr-2 text-primary" />
              توزيع القمع التسويقي
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-4">
              <div className="flex justify-between">
                <Label className="text-sm">أعلى القمع (TOFU)</Label>
                <span className="text-sm font-medium text-primary">{formData.tofu_percentage}%</span>
              </div>
              <Slider 
                value={[formData.tofu_percentage]} 
                min={0} 
                max={100} 
                step={1}
                onValueChange={(value) => updateFormData('tofu_percentage', value[0])}
              />
              {errors.tofu_percentage && (
                <p className="text-sm text-red-500">{errors.tofu_percentage}</p>
              )}
            </div>
            
            <div className="space-y-4">
              <div className="flex justify-between">
                <Label className="text-sm">وسط القمع (MOFU)</Label>
                <span className="text-sm font-medium text-primary">{formData.mofu_percentage}%</span>
              </div>
              <Slider 
                value={[formData.mofu_percentage]} 
                min={0} 
                max={100} 
                step={1}
                onValueChange={(value) => updateFormData('mofu_percentage', value[0])}
              />
              {errors.mofu_percentage && (
                <p className="text-sm text-red-500">{errors.mofu_percentage}</p>
              )}
            </div>
            
            <div className="space-y-4">
              <div className="flex justify-between">
                <Label className="text-sm">أسفل القمع (BOFU)</Label>
                <span className="text-sm font-medium text-primary">{formData.bofu_percentage}%</span>
              </div>
              <Slider 
                value={[formData.bofu_percentage]} 
                min={0} 
                max={100} 
                step={1}
                onValueChange={(value) => updateFormData('bofu_percentage', value[0])}
              />
              {errors.bofu_percentage && (
                <p className="text-sm text-red-500">{errors.bofu_percentage}</p>
              )}
            </div>
            
            {errors.funnelTotal && (
              <div className="p-3 bg-red-50 dark:bg-red-900/20 text-red-600 rounded-md text-sm">
                {errors.funnelTotal}
              </div>
            )}
            
            <div className="p-3 bg-muted rounded-md text-sm mt-4">
              <p>مجموع النسب المئوية للقمع التسويقي: {formData.tofu_percentage + formData.mofu_percentage + formData.bofu_percentage}% {(formData.tofu_percentage + formData.mofu_percentage + formData.bofu_percentage === 100) ? '✓' : ''}</p>
            </div>
          </CardContent>
        </Card>
        
        <div className="space-y-6">
          <Card className="shadow-sm hover:shadow-md transition-all bg-gradient-to-br from-card to-muted/10">
            <CardHeader>
              <CardTitle className="flex items-center text-lg">
                <PieChart className="h-5 w-5 mr-2 text-primary" />
                توزيع ميزانية التسويق
              </CardTitle>
            </CardHeader>
            <CardContent className="flex items-center justify-center py-8">
              <div className="w-full max-w-[250px] h-[250px] bg-muted/50 rounded-full flex items-center justify-center relative">
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                  <p className="text-xl font-bold">التوزيع النسبي</p>
                  <p className="text-sm text-muted-foreground">للميزانية التسويقية</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card className="shadow-sm hover:shadow-md transition-all bg-muted/10">
            <CardContent className="p-4 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2 space-x-reverse">
                  <div className="h-3 w-3 bg-primary rounded-sm"></div>
                  <span className="text-sm">أعلى القمع (TOFU)</span>
                </div>
                <span className="font-medium">{formData.tofu_percentage}%</span>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2 space-x-reverse">
                  <div className="h-3 w-3 bg-blue-400 rounded-sm"></div>
                  <span className="text-sm">وسط القمع (MOFU)</span>
                </div>
                <span className="font-medium">{formData.mofu_percentage}%</span>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2 space-x-reverse">
                  <div className="h-3 w-3 bg-green-500 rounded-sm"></div>
                  <span className="text-sm">أسفل القمع (BOFU)</span>
                </div>
                <span className="font-medium">{formData.bofu_percentage}%</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
      
      <div className="flex justify-center">
        <Card className="w-full lg:w-2/3 shadow-sm hover:shadow-md transition-all border-dashed border-2 border-muted">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-medium">تكامل المعلمات التسويقية</h3>
              <ArrowRight className="h-5 w-5 text-muted-foreground" />
            </div>
            
            <p className="text-muted-foreground mb-4">يتم تكامل هذه المعلمات مع صفحة التسويق لمساعدتك على تخطيط استراتيجيتك التسويقية بشكل أفضل.</p>
            
            <div className="p-4 bg-muted/20 rounded-md">
              <p className="text-sm">
                تعتمد صفحة التسويق على هذه النسب لتحديد توزيع الميزانية وتوصيات القنوات التسويقية المناسبة.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default MarketingParametersTab;
