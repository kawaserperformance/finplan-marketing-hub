
import React from 'react';
import { Button } from "@/components/ui/button";

interface FinancialHeaderProps {
  saving: boolean;
  onSave: () => void;
  selectedBusinessId: string;
}

const FinancialHeader = ({ saving, onSave, selectedBusinessId }: FinancialHeaderProps) => {
  return (
    <div className="flex justify-between items-center">
      <div>
        <h1 className="text-3xl font-bold">الخطة المالية</h1>
        <p className="text-muted-foreground mt-2">تحليل التكاليف والربحية والعائد على الاستثمار</p>
      </div>
      <Button 
        className="bg-primary text-white" 
        onClick={onSave} 
        disabled={saving || !selectedBusinessId}
      >
        {saving ? (
          <>
            <div className="animate-spin rounded-full h-4 w-4 border-t-2 border-b-2 border-white ml-2"></div>
            جاري الحفظ...
          </>
        ) : (
          'حفظ الخطة المالية'
        )}
      </Button>
    </div>
  );
};

export default FinancialHeader;
