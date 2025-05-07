
import React from "react";
import { useParameters } from "@/contexts/ParametersContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { PieChart, TrendingUp, ArrowRight } from "lucide-react";
import ParameterInput from "../ParameterInput";

const MarketingParametersTab: React.FC = () => {
  const { formData, errors, updateFormData } = useParameters();
  
  // حساب إجمالي النسب
  const totalPercentage = formData.tofu_percentage + formData.mofu_percentage + formData.bofu_percentage;
  const isValid = totalPercentage === 100;
  
  return (
    <div className="space-y-8 animate-fade-in">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="shadow-sm hover:shadow-md transition-all border-border">
          <CardHeader className="bg-gradient-to-r from-card to-primary/5 rounded-t-lg pb-3">
            <CardTitle className="flex items-center text-lg">
              <TrendingUp className="h-5 w-5 mr-2 text-primary" />
              توزيع القمع التسويقي
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6 pt-4">
            <div className="space-y-5">
              <div className="space-y-4">
                <div className="flex justify-between">
                  <Label className="text-sm font-medium">أعلى القمع (TOFU)</Label>
                  <span className="text-sm font-medium text-primary">{formData.tofu_percentage}%</span>
                </div>
                <Slider 
                  value={[formData.tofu_percentage]} 
                  min={0} 
                  max={100} 
                  step={1}
                  className="data-[value]:bg-primary"
                  onValueChange={(value) => updateFormData('tofu_percentage', value[0])}
                />
                {errors.tofu_percentage && (
                  <p className="text-sm text-destructive">{errors.tofu_percentage}</p>
                )}
              </div>
              
              <div className="space-y-4">
                <div className="flex justify-between">
                  <Label className="text-sm font-medium">وسط القمع (MOFU)</Label>
                  <span className="text-sm font-medium text-primary">{formData.mofu_percentage}%</span>
                </div>
                <Slider 
                  value={[formData.mofu_percentage]} 
                  min={0} 
                  max={100} 
                  step={1}
                  className="data-[value]:bg-blue-500"
                  onValueChange={(value) => updateFormData('mofu_percentage', value[0])}
                />
                {errors.mofu_percentage && (
                  <p className="text-sm text-destructive">{errors.mofu_percentage}</p>
                )}
              </div>
              
              <div className="space-y-4">
                <div className="flex justify-between">
                  <Label className="text-sm font-medium">أسفل القمع (BOFU)</Label>
                  <span className="text-sm font-medium text-primary">{formData.bofu_percentage}%</span>
                </div>
                <Slider 
                  value={[formData.bofu_percentage]} 
                  min={0} 
                  max={100} 
                  step={1}
                  className="data-[value]:bg-green-500"
                  onValueChange={(value) => updateFormData('bofu_percentage', value[0])}
                />
                {errors.bofu_percentage && (
                  <p className="text-sm text-destructive">{errors.bofu_percentage}</p>
                )}
              </div>
              
              {errors.funnelTotal && (
                <div className="p-3 bg-destructive/10 dark:bg-destructive/20 text-destructive rounded-md text-sm">
                  {errors.funnelTotal}
                </div>
              )}
              
              <div className={`p-3 ${isValid ? 'bg-primary/10 text-primary' : 'bg-muted'} rounded-md text-sm flex items-center justify-between`}>
                <p>مجموع النسب المئوية للقمع التسويقي: <span className="font-medium">{totalPercentage}%</span></p>
                {isValid && <span className="text-lg">✓</span>}
              </div>
            </div>
          </CardContent>
        </Card>
        
        <div className="space-y-6">
          <Card className="shadow-sm hover:shadow-md transition-all border-border">
            <CardHeader className="bg-gradient-to-r from-card to-primary/5 rounded-t-lg pb-3">
              <CardTitle className="flex items-center text-lg">
                <PieChart className="h-5 w-5 mr-2 text-primary" />
                توزيع ميزانية التسويق
              </CardTitle>
            </CardHeader>
            <CardContent className="flex items-center justify-center py-8">
              <div className="w-full max-w-[250px] h-[250px] bg-muted/50 rounded-full flex items-center justify-center relative overflow-hidden">
                {isValid && (
                  <>
                    <div style={{ height: '100%', width: '100%', position: 'absolute', top: 0, background: 'conic-gradient(var(--primary) 0%, var(--primary) ' + formData.tofu_percentage + '%, #60a5fa ' + formData.tofu_percentage + '%, #60a5fa ' + (formData.tofu_percentage + formData.mofu_percentage) + '%, #22c55e ' + (formData.tofu_percentage + formData.mofu_percentage) + '%, #22c55e 100%)' }}></div>
                    <div className="absolute inset-[15%] bg-card rounded-full flex flex-col items-center justify-center text-center">
                      <p className="text-xl font-bold">التوزيع النسبي</p>
                      <p className="text-sm text-muted-foreground">للميزانية التسويقية</p>
                    </div>
                  </>
                )}
                {!isValid && (
                  <div className="text-center text-muted-foreground">
                    <p>يجب أن يكون إجمالي النسب 100%</p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
          
          <Card className="shadow-sm hover:shadow-md transition-all border-border bg-card">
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
        <Card className="w-full lg:w-2/3 shadow-sm hover:shadow-md transition-all border-dashed border border-primary/30 bg-card">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-medium text-primary">تكامل المعلمات التسويقية</h3>
              <ArrowRight className="h-5 w-5 text-primary" />
            </div>
            
            <p className="text-muted-foreground mb-4">يتم تكامل هذه المعلمات مع صفحة التسويق لمساعدتك على تخطيط استراتيجيتك التسويقية بشكل أفضل.</p>
            
            <div className="p-4 bg-primary/5 rounded-md border border-primary/10">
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
