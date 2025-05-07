
import React from "react";
import { Calculator, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useParameters } from "@/contexts/ParametersContext";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card } from "@/components/ui/card";

const ParametersHeader: React.FC = () => {
  const navigate = useNavigate();
  const { businesses, selectedBusinessId, setSelectedBusinessId } = useParameters();
  
  const handleBack = () => {
    navigate('/dashboard');
  };
  
  return (
    <div className="flex flex-col gap-4 mb-6 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="flex flex-col">
          <h1 className="text-2xl md:text-3xl font-bold flex items-center gap-2 text-primary-foreground">
            <Calculator className="h-6 w-6 text-primary" />
            المعلمات الحسابية
          </h1>
          <p className="text-muted-foreground mt-1">
            تعديل وتحليل المعلمات الحسابية للنشاط التجاري لتحسين الأداء المالي
          </p>
        </div>
        <Button
          variant="outline"
          onClick={handleBack}
          className="flex items-center gap-2 hover:bg-primary/10 transition-colors self-start md:self-center"
        >
          <ArrowLeft className="h-4 w-4" />
          العودة للوحة التحكم
        </Button>
      </div>
      
      {businesses && businesses.length > 0 && (
        <Card className="p-4 bg-muted/10">
          <div className="flex flex-col md:flex-row gap-3 items-start md:items-center justify-between">
            <div className="text-sm font-medium">اختر النشاط التجاري:</div>
            <div className="w-full max-w-xs">
              <Select
                value={selectedBusinessId}
                onValueChange={setSelectedBusinessId}
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="اختر النشاط التجاري" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {businesses.map((business) => (
                      <SelectItem key={business.id} value={business.id}>
                        {business.name}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
};

export default ParametersHeader;
