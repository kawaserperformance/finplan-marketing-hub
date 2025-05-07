
import React, { useState } from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { useCurrency, CURRENCY_OPTIONS, Currency } from '@/contexts/CurrencyContext';
import { Check } from 'lucide-react';

const CurrencyTab = () => {
  const { currency, setCurrency, loading } = useCurrency();
  const [selectedCurrency, setSelectedCurrency] = useState<Currency>(currency);
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    if (selectedCurrency === currency) return;
    
    setSaving(true);
    try {
      await setCurrency(selectedCurrency);
    } finally {
      setSaving(false);
    }
  };

  return (
    <Card>
      <CardContent className="p-6 space-y-6">
        <div>
          <h3 className="text-lg font-medium mb-2">إعدادات العملة</h3>
          <p className="text-muted-foreground mb-6">اختر العملة المفضلة لديك لعرض المبالغ المالية</p>
        </div>

        <div className="space-y-4">
          <div className="grid gap-2">
            <label htmlFor="currency-selector" className="text-sm font-medium">
              العملة
            </label>
            <Select
              disabled={loading || saving}
              value={selectedCurrency}
              onValueChange={(value) => setSelectedCurrency(value as Currency)}
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="اختر العملة" />
              </SelectTrigger>
              <SelectContent>
                {CURRENCY_OPTIONS.map((currencyOption) => (
                  <SelectItem key={currencyOption.code} value={currencyOption.code}>
                    <div className="flex items-center justify-between w-full">
                      <span>{`${currencyOption.name} (${currencyOption.symbol})`}</span>
                      {currencyOption.code === currency && (
                        <Check className="h-4 w-4 text-primary mr-2" />
                      )}
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <Button 
            onClick={handleSave} 
            disabled={selectedCurrency === currency || loading || saving}
            className="w-full md:w-auto"
          >
            {saving ? 'جاري الحفظ...' : 'حفظ التغييرات'}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default CurrencyTab;
