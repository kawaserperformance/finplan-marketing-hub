
import React from 'react';
import { CardDescription, CardHeader, CardTitle, Card, CardContent } from "@/components/ui/card";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { Layers } from "lucide-react";
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';

interface MarketSegmentProps {
  name: string;
  value: number;
  color: string;
}

interface MarketSegmentationProps {
  segments?: MarketSegmentProps[];
  onAddSegment?: () => void;
}

const MarketSegmentation = ({ segments, onAddSegment }: MarketSegmentationProps) => {
  // Default segments if none are provided
  const defaultSegments: MarketSegmentProps[] = segments || [
    { name: 'الشباب (18-30)', value: 35, color: '#29e45c' },
    { name: 'البالغين (31-50)', value: 45, color: '#03062f' },
    { name: 'كبار السن (51+)', value: 20, color: '#ffde59' }
  ];

  return (
    <Card className="h-full">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 space-x-reverse">
            <Layers className="h-5 w-5 text-primary" />
            <CardTitle>تقسيم السوق</CardTitle>
          </div>
          {onAddSegment && (
            <Button variant="outline" size="sm" onClick={onAddSegment}>
              <Plus className="h-4 w-4 ml-2" />
              إضافة شريحة
            </Button>
          )}
        </div>
        <CardDescription>
          تحليل شرائح السوق المستهدفة حسب الخصائص الديموغرافية
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-[250px]">
          <ChartContainer
            id="market-segments-chart"
            className="h-full w-full"
            config={Object.fromEntries(
              defaultSegments.map(segment => [
                segment.name,
                { color: segment.color }
              ])
            )}
          >
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={defaultSegments}
                  cx="50%"
                  cy="50%"
                  labelLine={true}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {defaultSegments.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Legend />
                <ChartTooltip
                  content={
                    <ChartTooltipContent 
                      formatter={(value) => [`${value}%`, 'نسبة الشريحة']}
                    />
                  }
                />
              </PieChart>
            </ResponsiveContainer>
          </ChartContainer>
        </div>
        <div className="mt-4">
          <ul className="grid grid-cols-1 gap-2">
            {defaultSegments.map((segment, index) => (
              <li key={index} className="flex justify-between items-center">
                <div className="flex items-center">
                  <div
                    className="w-3 h-3 ml-2 rounded-sm"
                    style={{ backgroundColor: segment.color }}
                  />
                  <span className="text-sm font-medium">{segment.name}</span>
                </div>
                <span className="text-sm">{segment.value}%</span>
              </li>
            ))}
          </ul>
        </div>
      </CardContent>
    </Card>
  );
};

export default MarketSegmentation;
