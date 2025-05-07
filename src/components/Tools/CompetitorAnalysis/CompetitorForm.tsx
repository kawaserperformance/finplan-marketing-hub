
import React from 'react';
import { Input } from '@/components/ui/input';
import { Slider } from '@/components/ui/slider';
import { Card } from '@/components/ui/card';
import { Competitor } from '@/types/tools';

interface CompetitorFormData {
  name: string;
  pricing: number;
  quality: number;
  marketing: number;
  innovation: number;
  customerService: number;
}

interface CompetitorFormProps {
  competitors: Competitor[];
  competitor: CompetitorFormData;
  onChange: React.Dispatch<React.SetStateAction<CompetitorFormData>>;
}

const CompetitorForm: React.FC<CompetitorFormProps> = ({ competitor, onChange }) => {
  const handleChange = (field: keyof CompetitorFormData, value: string | number) => {
    onChange(prev => ({ ...prev, [field]: value }));
  };
  
  return (
    <Card className="p-4 border shadow-sm">
      <div className="mb-4">
        <label htmlFor="name" className="block text-sm font-medium mb-1">اسم المنافس</label>
        <Input
          id="name"
          value={competitor.name}
          onChange={(e) => handleChange('name', e.target.value)}
          placeholder="أدخل اسم المنافس"
          className="w-full"
        />
      </div>
      
      <div className="space-y-6 mt-6">
        <div>
          <div className="flex justify-between mb-2">
            <label className="text-sm font-medium">التسعير التنافسي</label>
            <span className="text-sm">{competitor.pricing}</span>
          </div>
          <Slider
            value={[competitor.pricing]}
            min={0}
            max={100}
            step={1}
            onValueChange={(value) => handleChange('pricing', value[0])}
            className="w-full"
          />
        </div>
        
        <div>
          <div className="flex justify-between mb-2">
            <label className="text-sm font-medium">جودة المنتج/الخدمة</label>
            <span className="text-sm">{competitor.quality}</span>
          </div>
          <Slider
            value={[competitor.quality]}
            min={0}
            max={100}
            step={1}
            onValueChange={(value) => handleChange('quality', value[0])}
            className="w-full"
          />
        </div>
        
        <div>
          <div className="flex justify-between mb-2">
            <label className="text-sm font-medium">قوة التسويق</label>
            <span className="text-sm">{competitor.marketing}</span>
          </div>
          <Slider
            value={[competitor.marketing]}
            min={0}
            max={100}
            step={1}
            onValueChange={(value) => handleChange('marketing', value[0])}
            className="w-full"
          />
        </div>
        
        <div>
          <div className="flex justify-between mb-2">
            <label className="text-sm font-medium">الابتكار</label>
            <span className="text-sm">{competitor.innovation}</span>
          </div>
          <Slider
            value={[competitor.innovation]}
            min={0}
            max={100}
            step={1}
            onValueChange={(value) => handleChange('innovation', value[0])}
            className="w-full"
          />
        </div>
        
        <div>
          <div className="flex justify-between mb-2">
            <label className="text-sm font-medium">خدمة العملاء</label>
            <span className="text-sm">{competitor.customerService}</span>
          </div>
          <Slider
            value={[competitor.customerService]}
            min={0}
            max={100}
            step={1}
            onValueChange={(value) => handleChange('customerService', value[0])}
            className="w-full"
          />
        </div>
      </div>
    </Card>
  );
};

export default CompetitorForm;
