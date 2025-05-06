
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Activity, TrendingUp, MousePointerClick, Users } from "lucide-react";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { InfoIcon } from "lucide-react";

interface ChannelPerformanceData {
  name: string;
  impressions: number;
  clicks: number;
  conversions: number;
}

interface MarketingChannelPerformanceProps {
  selectedChannels: string[];
  marketData?: any;
}

const MarketingChannelPerformance = ({ selectedChannels, marketData }: MarketingChannelPerformanceProps) => {
  // بيانات تجريبية لأداء القنوات التسويقية
  const getChannelData = (channelId: string): ChannelPerformanceData => {
    switch (channelId) {
      case 'social_media':
        return { name: 'وسائل التواصل', impressions: 12000, clicks: 1500, conversions: 120 };
      case 'search_engine':
        return { name: 'محركات البحث', impressions: 8000, clicks: 2000, conversions: 180 };
      case 'email':
        return { name: 'البريد الإلكتروني', impressions: 5000, clicks: 1200, conversions: 150 };
      case 'content':
        return { name: 'التسويق بالمحتوى', impressions: 7500, clicks: 950, conversions: 90 };
      case 'influencer':
        return { name: 'المؤثرين', impressions: 15000, clicks: 1800, conversions: 110 };
      default:
        return { name: channelId, impressions: 5000, clicks: 800, conversions: 60 };
    }
  };

  // تحضير البيانات للرسم البياني
  const chartData = selectedChannels.map(channel => getChannelData(channel));
  
  // حساب معدل التحويل لكل قناة
  const conversionRates = chartData.map(channel => ({
    name: channel.name,
    rate: ((channel.conversions / channel.clicks) * 100).toFixed(1)
  }));

  // حساب إجمالي النتائج
  const totalImpressions = chartData.reduce((sum, channel) => sum + channel.impressions, 0);
  const totalClicks = chartData.reduce((sum, channel) => sum + channel.clicks, 0);
  const totalConversions = chartData.reduce((sum, channel) => sum + channel.conversions, 0);
  const averageConversionRate = totalClicks > 0 
    ? ((totalConversions / totalClicks) * 100).toFixed(1) 
    : "0.0";

  if (selectedChannels.length === 0) {
    return (
      <Card className="mb-6">
        <CardHeader>
          <div className="flex items-center space-x-2 space-x-reverse">
            <Activity className="h-5 w-5 text-primary" />
            <CardTitle>أداء القنوات التسويقية</CardTitle>
          </div>
          <CardDescription>
            الرجاء اختيار قنوات تسويقية لعرض إحصائيات الأداء
          </CardDescription>
        </CardHeader>
      </Card>
    );
  }

  return (
    <Card className="mb-6">
      <CardHeader>
        <div className="flex items-center space-x-2 space-x-reverse">
          <Activity className="h-5 w-5 text-primary" />
          <CardTitle>أداء القنوات التسويقية</CardTitle>
        </div>
        <CardDescription>
          تحليل مقارن لأداء القنوات التسويقية المختارة
        </CardDescription>
      </CardHeader>
      <CardContent>
        {marketData && (
          <Alert className="mb-4 bg-blue-50">
            <InfoIcon className="h-4 w-4" />
            <AlertTitle>تكامل مع بيانات السوق</AlertTitle>
            <AlertDescription className="text-sm">
              يستهدف التسويق سوق بحجم {marketData.market_size?.toLocaleString() || 'غير محدد'} ريال، 
              مع حصة سوقية حالية {marketData.market_share || 0}%. 
              {marketData.target_market && (
                <span> السوق المستهدف: {marketData.target_market}</span>
              )}
            </AlertDescription>
          </Alert>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="flex items-center p-4 border rounded-lg bg-muted/20">
            <Users className="h-8 w-8 text-primary ml-3" />
            <div>
              <p className="text-sm text-muted-foreground">إجمالي المشاهدات</p>
              <h3 className="text-2xl font-bold">{totalImpressions.toLocaleString()}</h3>
            </div>
          </div>
          
          <div className="flex items-center p-4 border rounded-lg bg-muted/20">
            <MousePointerClick className="h-8 w-8 text-primary ml-3" />
            <div>
              <p className="text-sm text-muted-foreground">إجمالي النقرات</p>
              <h3 className="text-2xl font-bold">{totalClicks.toLocaleString()}</h3>
            </div>
          </div>
          
          <div className="flex items-center p-4 border rounded-lg bg-muted/20">
            <TrendingUp className="h-8 w-8 text-primary ml-3" />
            <div>
              <p className="text-sm text-muted-foreground">معدل التحويل</p>
              <h3 className="text-2xl font-bold">{averageConversionRate}%</h3>
            </div>
          </div>
        </div>
        
        <div className="h-80 pt-4">
          <ChartContainer
            config={{
              impressions: { label: "المشاهدات", color: "#29e45c" },
              clicks: { label: "النقرات", color: "#03062f" },
              conversions: { label: "التحويلات", color: "#ffde59" },
            }}
          >
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={chartData}
                margin={{ top: 10, right: 10, left: 10, bottom: 40 }}
                barGap={8}
              >
                <XAxis 
                  dataKey="name" 
                  tick={{ fill: "#3e3f5f" }} 
                  angle={-45}
                  textAnchor="end"
                  tickMargin={10}
                />
                <YAxis tick={{ fill: "#3e3f5f" }} />
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <ChartTooltip
                  content={
                    <ChartTooltipContent formatter={(value, name) => [
                      `${value.toLocaleString()}`,
                      name === "impressions" ? "مشاهدات" : name === "clicks" ? "نقرات" : "تحويلات"
                    ]}/>
                  }
                />
                <Bar dataKey="impressions" name="المشاهدات" fill="var(--color-impressions)" radius={[4, 4, 0, 0]} />
                <Bar dataKey="clicks" name="النقرات" fill="var(--color-clicks)" radius={[4, 4, 0, 0]} />
                <Bar dataKey="conversions" name="التحويلات" fill="var(--color-conversions)" radius={[4, 4, 0, 0]} />
                <Legend formatter={(value) => <span>{value}</span>} />
              </BarChart>
            </ResponsiveContainer>
          </ChartContainer>
        </div>
        
        <div className="mt-6 p-4 border rounded-md bg-muted/20">
          <h3 className="font-semibold mb-3">معدلات التحويل حسب القناة</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {conversionRates.map((item, index) => (
              <div key={index} className="flex justify-between items-center">
                <span className="text-sm">{item.name}</span>
                <span className={`font-bold ${parseFloat(item.rate) > 8 ? 'text-green-600' : parseFloat(item.rate) > 5 ? 'text-yellow-600' : 'text-red-600'}`}>
                  {item.rate}%
                </span>
              </div>
            ))}
          </div>
        </div>
        
        {marketData?.competitors && (
          <div className="mt-6 p-4 border rounded-md bg-blue-50">
            <h3 className="font-semibold mb-2">استراتيجيات المنافسين</h3>
            <p className="text-sm text-gray-600 mb-2">
              المنافسين الرئيسيين: {marketData.competitors}
            </p>
            <p className="text-sm">
              قد تحتاج إلى تعديل استراتيجيات القنوات التسويقية بناءً على تحركات المنافسين في السوق.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default MarketingChannelPerformance;
