
import React from 'react';
import { useBreakEven } from '@/contexts/BreakEvenContext';
import { Button } from '@/components/ui/button';
import { TrendingUp, Save } from 'lucide-react';
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card } from '@/components/ui/card';

export const BreakEvenHeader = () => {
  const { businesses, selectedBusinessId, setSelectedBusinessId, saving, saveBreakEvenData } = useBreakEven();

  // Fixed: Added event handler wrapper for saveBreakEvenData
  const handleSaveClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    saveBreakEvenData();
  };

  return (
    <Card className="p-4">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold flex items-center gap-2">
            <TrendingUp className="h-6 w-6 text-primary" />
            تحليل نقطة التعادل
          </h1>
          <p className="text-muted-foreground mt-1">
            حساب نقطة التعادل وتحليل العلاقة بين التكاليف والإيرادات والأرباح
          </p>
        </div>
        
        <div className="flex flex-col md:flex-row gap-3 w-full md:w-auto">
          <div className="w-full md:w-[240px]">
            <Select value={selectedBusinessId} onValueChange={setSelectedBusinessId}>
              <SelectTrigger>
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
          
          <Button onClick={handleSaveClick} disabled={saving} className="bg-primary hover:bg-primary/90">
            {saving ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-t-2 border-b-2 border-white me-2"></div>
                جاري الحفظ...
              </>
            ) : (
              <>
                <Save className="h-4 w-4 me-2" />
                حفظ التحليل
              </>
            )}
          </Button>
        </div>
      </div>
    </Card>
  );
};

export default BreakEvenHeader;
