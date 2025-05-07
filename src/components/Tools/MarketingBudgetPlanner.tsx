
import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts";
import { Save, Sliders } from "lucide-react";
import { useMarketingBudget } from '@/hooks/useMarketingBudget';
import { useBusinessSelector } from '@/hooks/useBusinessSelector';
import { BudgetDistribution } from "@/types/tools";

interface MarketingBudgetPlannerProps {
  initialBusinessId?: string;
}

const MarketingBudgetPlanner = ({ initialBusinessId }: MarketingBudgetPlannerProps = {}) => {
  const { businesses, selectedBusinessId, handleBusinessChange } = useBusinessSelector({
    initialBusinessId,
  });
  
  const {
    totalBudget,
    setTotalBudget,
    distribution,
    setDistribution,
    loading,
    saving,
    saveMarketingBudget
  } = useMarketingBudget(selectedBusinessId);

  const COLORS = ["#29e45c", "#03062f", "#ffde59", "#3e3f5f", "#c1c1cb"];

  const handleDistributionChange = (index: number, value: number) => {
    // تحديث قيمة واحدة في توزيع الميزانية
    const newDistribution = [...distribution];
    newDistribution[index] = { ...newDistribution[index], value };
    setDistribution(newDistribution);
  };

  const addChannel = () => {
    setDistribution([...distribution, { name: "قناة جديدة", value: 0 }]);
  };

  const removeChannel = (index: number) => {
    setDistribution(distribution.filter((_, i) => i !== index));
  };

  const handleNameChange = (index: number, name: string) => {
    const newDistribution = [...distribution];
    newDistribution[index] = { ...newDistribution[index], name };
    setDistribution(newDistribution);
  };

  const calculateBudgetAmount = (percentage: number) => {
    return (percentage / 100) * totalBudget;
  };

  const renderTooltip = ({ payload }: any) => {
    if (payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-card p-3 shadow-md border rounded-md">
          <p className="text-sm font-medium">{`${data.name}: ${data.value}%`}</p>
          <p className="text-xs text-muted-foreground">
            {`المبلغ: ${calculateBudgetAmount(data.value).toLocaleString()} ريال`}
          </p>
        </div>
      );
    }
    return null;
  };

  if (businesses.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="text-center">لا توجد أعمال تجارية</CardTitle>
        </CardHeader>
        <CardContent className="text-center text-muted-foreground">
          يرجى إنشاء نشاط تجاري أولاً للبدء في استخدام مخطط ميزانية التسويق
        </CardContent>
      </Card>
    );
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {businesses.length > 1 && (
        <div>
          <Label htmlFor="business-selector">اختر النشاط التجاري</Label>
          <select
            id="business-selector"
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm mt-1"
            value={selectedBusinessId}
            onChange={(e) => handleBusinessChange(e.target.value)}
          >
            {businesses.map(business => (
              <option key={business.id} value={business.id}>
                {business.name}
              </option>
            ))}
          </select>
        </div>
      )}

      <div className="flex justify-end">
        <Button 
          onClick={saveMarketingBudget} 
          disabled={saving} 
          className="mb-4"
        >
          {saving ? (
            <>
              <div className="animate-spin rounded-full h-4 w-4 border-t-2 border-b-2 border-white me-2"></div>
              جاري الحفظ...
            </>
          ) : (
            <>
              <Save className="h-4 w-4 me-2" />
              حفظ الميزانية
            </>
          )}
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-6">
          <div>
            <Label htmlFor="budget">الميزانية الإجمالية (بالريال)</Label>
            <Input
              id="budget"
              type="number"
              min="0"
              value={totalBudget}
              onChange={(e) => setTotalBudget(Number(e.target.value))}
              className="mt-1"
            />
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <Label>توزيع الميزانية</Label>
              <Button
                onClick={addChannel}
                size="sm"
                variant="outline"
                className="text-xs"
              >
                + إضافة قناة
              </Button>
            </div>
            
            <div className="space-y-4">
              {distribution.map((channel, index) => (
                <div key={index} className="flex items-center space-x-4 space-x-reverse">
                  <div className="w-full">
                    <div className="flex justify-between items-center mb-1">
                      <div className="flex items-center gap-2">
                        <div 
                          className="w-3 h-3 rounded-full" 
                          style={{ backgroundColor: COLORS[index % COLORS.length] }} 
                        />
                        <input
                          type="text"
                          value={channel.name}
                          onChange={(e) => handleNameChange(index, e.target.value)}
                          className="bg-transparent border-none text-sm font-medium p-0 focus:outline-none focus:ring-0 w-32 md:w-auto"
                        />
                      </div>
                      <div className="flex items-center gap-1">
                        <span className="text-sm text-muted-foreground">
                          {calculateBudgetAmount(channel.value).toLocaleString()} ريال
                        </span>
                        <Button
                          size="icon"
                          variant="ghost"
                          className="h-6 w-6 text-destructive hover:text-destructive hover:bg-destructive/10"
                          onClick={() => removeChannel(index)}
                        >
                          &times;
                        </Button>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <div className="flex-grow h-3 bg-muted rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${channel.value}%`,
                            backgroundColor: COLORS[index % COLORS.length]
                          }}
                        />
                      </div>
                      <div className="w-16 flex items-center gap-1">
                        <input
                          type="number"
                          min="0"
                          max="100"
                          value={channel.value}
                          onChange={(e) => handleDistributionChange(index, Number(e.target.value))}
                          className="w-12 h-7 text-xs border rounded-md text-center p-1"
                        />
                        <span className="text-xs">%</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sliders className="h-5 w-5 text-primary" /> توزيع الميزانية
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4">
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart margin={{ top: 0, right: 0, bottom: 0, left: 0 }}>
                  <Pie
                    data={distribution.filter(item => item.value > 0)}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    outerRadius={90}
                    innerRadius={40}
                    fill="#8884d8"
                    dataKey="value"
                    nameKey="name"
                    paddingAngle={2}
                  >
                    {distribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip content={renderTooltip} />
                  <Legend formatter={(value) => <span className="text-xs">{value}</span>} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            
            <div className="mt-4">
              <div className="text-center text-muted-foreground text-sm">
                <p>إجمالي الميزانية: <span className="font-medium text-foreground">{totalBudget.toLocaleString()} ريال</span></p>
                {distribution.reduce((acc, item) => acc + item.value, 0) !== 100 && (
                  <p className="text-orange-500 text-xs mt-1">
                    تنبيه: مجموع النسب المئوية يجب أن يساوي 100% (الحالي: {distribution.reduce((acc, item) => acc + item.value, 0)}%)
                  </p>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default MarketingBudgetPlanner;
