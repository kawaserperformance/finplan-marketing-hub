
import React from "react";
import { useParameters } from "@/contexts/ParametersContext";
import BasicParameters from "@/components/Parameters/BasicParameters";
import ParameterProgress from "@/components/Parameters/ParameterProgress";
import ParameterPresets from "@/components/Parameters/tools/ParameterPresets";
import ParameterTips from "@/components/Parameters/tips/ParameterTips";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BarChart3, TrendingUp, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";
import { TooltipProvider } from "@/components/ui/tooltip";

const BasicParametersTab: React.FC = () => {
  const { formData, errors, setFormData, updateFormData, activeTab } = useParameters();

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <BasicParameters 
            formData={formData} 
            errors={errors}
            setFormData={setFormData}
            updateFormData={updateFormData}
          />
        </div>
        <div>
          <div className="space-y-6">
            <Card className="p-4 bg-gradient-to-br from-card to-muted/20 hover:shadow-md transition-all">
              <ParameterProgress 
                formData={formData}
                errors={errors}
                activeTab={activeTab}
              />
            </Card>
            
            <Card className="p-4 bg-muted/10 hover:shadow-md transition-all">
              <ParameterPresets
                formData={formData}
                setFormData={setFormData}
                activeTab={activeTab}
              />
            </Card>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card className="p-6 shadow-sm hover:shadow-md transition-all bg-gradient-to-br from-background to-muted/10">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-medium flex items-center">
                <BarChart3 className="h-5 w-5 mr-2 text-primary" />
                تحليلات نقطة التعادل والتكاليف
              </h3>
              <Link to="/dashboard/parameter-analytics">
                <Button variant="outline" size="sm" className="flex items-center gap-1">
                  <ExternalLink className="h-4 w-4" />
                  تحليلات متقدمة
                </Button>
              </Link>
            </div>
            <p className="text-muted-foreground mb-4">تحليل البيانات المالية يساعد على اتخاذ قرارات أفضل للنشاط التجاري.</p>
            <div className="bg-muted/20 rounded-md p-4 text-center">
              <span className="text-sm">لعرض تحليلات متقدمة، قم بإدخال المعلمات الأساسية أولاً</span>
            </div>
          </Card>
          
          <Card className="p-6 shadow-sm hover:shadow-md transition-all bg-gradient-to-br from-background to-muted/10">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-medium flex items-center">
                <TrendingUp className="h-5 w-5 mr-2 text-primary" />
                تحليل العائد على الاستثمار
              </h3>
              <Link to="/dashboard/parameter-analytics">
                <Button variant="outline" size="sm" className="flex items-center gap-1">
                  <ExternalLink className="h-4 w-4" />
                  تفاصيل
                </Button>
              </Link>
            </div>
            <p className="text-muted-foreground mb-4">حساب الوقت اللازم لاسترداد الاستثمار الأولي.</p>
            <div className="bg-muted/20 rounded-md p-4 text-center">
              <span className="text-sm">أدخل قيمة الاستثمار الأولي لحساب فترة الاسترداد</span>
            </div>
          </Card>
        </div>

        <div className="lg:col-span-1">
          <Card className="p-4 h-full bg-gradient-to-br from-card to-muted/10 hover:shadow-md transition-all">
            <TooltipProvider>
              <ParameterTips activeTab={activeTab} />
            </TooltipProvider>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default BasicParametersTab;
