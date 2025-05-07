
import React from 'react';
import { Button } from '@/components/ui/button';
import { Save, ChartBarIcon } from 'lucide-react';
import { useCurrency } from '@/contexts/CurrencyContext';

interface FinancialHeaderProps {
  saving: boolean;
  onSave: () => Promise<boolean>;
  selectedBusinessId: string;
  formatCurrency: (value: number) => string;
}

const FinancialHeader: React.FC<FinancialHeaderProps> = ({
  saving,
  onSave,
  selectedBusinessId,
  formatCurrency
}) => {
  const { currency } = useCurrency();

  return (
    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">التحليل المالي</h2>
        <p className="text-muted-foreground mt-1">
          تحليل وإدارة البيانات المالية لنشاطك التجاري ({currency})
        </p>
      </div>
      {selectedBusinessId && (
        <Button onClick={onSave} disabled={saving} className="flex items-center gap-2">
          {saving ? (
            <>جاري الحفظ...</>
          ) : (
            <>
              <Save className="h-4 w-4" />
              حفظ البيانات المالية
            </>
          )}
        </Button>
      )}
    </div>
  );
};

export default FinancialHeader;
