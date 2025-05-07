
import React from 'react';
import { BarChart2, TrendingUp } from "lucide-react";
import { Bar, ComposedChart, CartesianGrid, Legend, ResponsiveContainer, XAxis, YAxis, Line, Tooltip } from "recharts";
import { ChartContainer } from "@/components/ui/chart";
import { TrendDataItem } from './types';

interface TrendsTabProps {
  trendsData: TrendDataItem[];
}

const TrendsTab = ({ trendsData }: TrendsTabProps) => {
  const renderTooltipContent = ({ payload, label }: any) => {
    if (!payload || !payload.length) return null;
    
    return (
      <div className="rounded-lg border bg-background p-2 shadow-sm">
        <div className="mb-1 border-b px-2 py-1 font-medium">{label}</div>
        <div className="grid gap-1.5 p-2">
          {payload.map((entry: any, index: number) => (
            <div key={`item-${index}`} className="flex items-center gap-2">
              <div
                className="h-3 w-3 shrink-0 rounded-full"
                style={{ backgroundColor: entry.color }}
              />
              <span className="min-w-24 flex-1 font-medium text-muted-foreground">
                {entry.name === "impressions" ? "مشاهدات" : 
                 entry.name === "clicks" ? "نقرات" : "تحويلات"}
              </span>
              <span className="font-medium tabular-nums">
                {`${entry.value.toLocaleString()}`}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <>
      <div className="h-80 pt-4">
        <ChartContainer
          config={{
            impressions: { label: "المشاهدات", color: "#29e45c" },
            clicks: { label: "النقرات", color: "#03062f" },
            conversions: { label: "التحويلات", color: "#ffde59" },
          }}
        >
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart
              data={trendsData}
              margin={{ top: 10, right: 10, left: 10, bottom: 10 }}
            >
              <defs>
                <linearGradient id="colorImpressionsBar" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#29e45c" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#29e45c" stopOpacity={0.2}/>
                </linearGradient>
              </defs>
              <XAxis dataKey="month" tick={{ fill: "#3e3f5f" }} stroke="#e0e0e0" />
              <YAxis tick={{ fill: "#3e3f5f" }} stroke="#e0e0e0" />
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e0e0e0" />
              <Tooltip content={renderTooltipContent} />
              <Bar 
                dataKey="impressions" 
                name="المشاهدات" 
                fill="url(#colorImpressionsBar)" 
                radius={[4, 4, 0, 0]} 
                animationDuration={1500}
              />
              <Line 
                type="monotone" 
                dataKey="clicks" 
                name="النقرات" 
                stroke="var(--color-clicks)" 
                strokeWidth={3} 
                dot={{ stroke: 'var(--color-clicks)', strokeWidth: 2, fill: 'white', r: 4 }}
                activeDot={{ r: 8, strokeWidth: 2, stroke: 'white' }}
                animationDuration={1500}
                animationBegin={300}
              />
              <Line 
                type="monotone" 
                dataKey="conversions" 
                name="التحويلات" 
                stroke="var(--color-conversions)" 
                strokeWidth={3}
                dot={{ stroke: 'var(--color-conversions)', strokeWidth: 2, fill: 'white', r: 4 }}
                activeDot={{ r: 8, strokeWidth: 2, stroke: 'white' }}
                animationDuration={1500}
                animationBegin={600}
              />
              <Legend formatter={(value) => <span className="text-xs font-medium">{value}</span>} />
            </ComposedChart>
          </ResponsiveContainer>
        </ChartContainer>
      </div>
      
      <div className="mt-6 p-4 border rounded-md bg-muted/20">
        <div className="flex items-center mb-3">
          <BarChart2 className="h-5 w-5 text-primary ml-2" />
          <h3 className="font-semibold">تحليل الاتجاهات</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-3 border rounded-md bg-green-50/50 hover:shadow-md transition-shadow">
            <h4 className="text-sm font-medium text-green-800">المشاهدات</h4>
            <p className="text-2xl font-bold text-green-800">+162.5%</p>
            <div className="flex items-center mt-1 text-xs text-green-700">
              <TrendingUp className="h-3 w-3 ml-1" />
              <span>نمو ممتاز خلال 6 أشهر</span>
            </div>
          </div>
          <div className="p-3 border rounded-md bg-indigo-50/50 hover:shadow-md transition-shadow">
            <h4 className="text-sm font-medium text-indigo-800">النقرات</h4>
            <p className="text-2xl font-bold text-indigo-800">+150%</p>
            <div className="flex items-center mt-1 text-xs text-indigo-700">
              <TrendingUp className="h-3 w-3 ml-1" />
              <span>زيادة مستمرة</span>
            </div>
          </div>
          <div className="p-3 border rounded-md bg-amber-50/50 hover:shadow-md transition-shadow">
            <h4 className="text-sm font-medium text-amber-800">التحويلات</h4>
            <p className="text-2xl font-bold text-amber-800">+177.8%</p>
            <div className="flex items-center mt-1 text-xs text-amber-700">
              <TrendingUp className="h-3 w-3 ml-1" />
              <span>معدل نمو أعلى من النقرات</span>
            </div>
          </div>
        </div>
      </div>
      
      <div className="mt-4 p-4 border rounded-md bg-blue-50 border-blue-100">
        <h3 className="font-semibold mb-2">تحليل وتوصيات</h3>
        <p className="text-sm text-muted-foreground mb-2">
          تظهر البيانات نمواً مطرداً في جميع المؤشرات الرئيسية، مع ملاحظة أن معدل نمو التحويلات أعلى من معدل نمو النقرات، مما يشير إلى تحسن في جودة الزيارات والفعالية العامة للحملات.
        </p>
        <div className="mt-3 border-t border-blue-100 pt-3">
          <h4 className="text-sm font-medium mb-2">الخطوات القادمة:</h4>
          <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
            <li>الاستمرار في تحسين استهداف الجمهور لمواصلة رفع معدلات التحويل</li>
            <li>زيادة الاستثمار في القنوات الأكثر نمواً خلال الفترة الأخيرة</li>
            <li>تجربة استراتيجيات محتوى جديدة لتعزيز مشاركة الجمهور</li>
          </ul>
        </div>
      </div>
    </>
  );
};

export default TrendsTab;
