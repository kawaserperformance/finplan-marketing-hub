
import React, { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts";
import { Slider } from "@/components/ui/slider";

const COLORS = ["#29e45c", "#3e3f5f", "#ffde59", "#0ea5e9", "#f97316"];

const MarketingBudgetPlanner = () => {
  const [totalBudget, setTotalBudget] = useState<number>(10000);
  const [distribution, setDistribution] = useState<{ name: string; value: number }[]>([
    { name: "وسائل التواصل الاجتماعي", value: 30 },
    { name: "إعلانات البحث", value: 25 },
    { name: "تسويق المحتوى", value: 20 },
    { name: "البريد الإلكتروني", value: 15 },
    { name: "التسويق بالعمولة", value: 10 },
  ]);

  const calculateActualValues = () => {
    const totalPercentage = distribution.reduce((sum, item) => sum + item.value, 0);
    
    return distribution.map(item => ({
      name: item.name,
      value: Math.round((item.value / totalPercentage) * totalBudget)
    }));
  };

  const handleSliderChange = (index: number, newValue: number[]) => {
    const updatedDistribution = [...distribution];
    updatedDistribution[index].value = newValue[0];
    setDistribution(updatedDistribution);
  };

  const handleResetDistribution = () => {
    setDistribution([
      { name: "وسائل التواصل الاجتماعي", value: 30 },
      { name: "إعلانات البحث", value: 25 },
      { name: "تسويق المحتوى", value: 20 },
      { name: "البريد الإلكتروني", value: 15 },
      { name: "التسويق بالعمولة", value: 10 },
    ]);
  };

  return (
    <div className="space-y-4">
      <div>
        <Label htmlFor="total-budget">الميزانية الإجمالية (ريال)</Label>
        <Input
          id="total-budget"
          type="number"
          value={totalBudget}
          onChange={(e) => setTotalBudget(Number(e.target.value))}
          className="mt-1"
        />
      </div>

      <div className="space-y-3">
        <h3 className="font-medium">توزيع الميزانية</h3>
        
        {distribution.map((item, index) => (
          <div key={index} className="space-y-1">
            <div className="flex justify-between text-sm">
              <span>{item.name}</span>
              <div className="flex space-x-reverse space-x-4">
                <span>{Math.round((item.value / distribution.reduce((sum, i) => sum + i.value, 0)) * 100)}%</span>
                <span>{Math.round((item.value / distribution.reduce((sum, i) => sum + i.value, 0)) * totalBudget)} ريال</span>
              </div>
            </div>
            <Slider
              value={[item.value]}
              min={0}
              max={100}
              step={1}
              onValueChange={(value) => handleSliderChange(index, value)}
            />
          </div>
        ))}
      </div>

      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={calculateActualValues()}
              cx="50%"
              cy="50%"
              labelLine={true}
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
              label={({name, percent}) => `${name}: ${(percent * 100).toFixed(0)}%`}
            >
              {calculateActualValues().map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip 
              formatter={(value) => [`${value.toLocaleString()} ريال`, '']}
            />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <Button onClick={handleResetDistribution} variant="outline" className="w-full">
        إعادة ضبط التوزيع
      </Button>
    </div>
  );
};

export default MarketingBudgetPlanner;
