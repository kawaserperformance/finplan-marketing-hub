import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Activity, TrendingUp, MousePointerClick, Users, BarChart2 } from "lucide-react";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, XAxis, YAxis, Tooltip, Line, ComposedChart } from "recharts";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { InfoIcon } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";

interface ChannelPerformanceData {
  name: string;
  impressions: number;
  clicks: number;
  conversions: number;
  ctr: number;
  conversionRate: number;
  costPerClick: number;
  costPerConversion: number;
}

interface MarketingChannelPerformanceProps {
  selectedChannels: string[];
  marketData?: any;
}

const MarketingChannelPerformance = ({ selectedChannels, marketData }: MarketingChannelPerformanceProps) => {
  // مساعد للتحويل الآمن للأرقام
  const safeToFixed = (value: any, decimals: number = 2): string => {
    if (typeof value === 'number') {
      return value.toFixed(decimals);
    } else if (typeof value === 'string' && !isNaN(parseFloat(value))) {
      return parseFloat(value).toFixed(decimals);
    }
    return '0.00'; // قيمة افتراضية
  };

  // بيانات تجريبية لأداء القنوات التسويقية
  const getChannelData = (channelId: string): ChannelPerformanceData => {
    switch (channelId) {
      case 'social_media':
        return { 
          name: 'وسائل التواصل', 
          impressions: 12000, 
          clicks: 1500, 
          conversions: 120, 
          ctr: 12.5, 
          conversionRate: 8.0, 
          costPerClick: 2.5,
          costPerConversion: 31.25
        };
      case 'search_engine':
        return { 
          name: 'محركات البحث', 
          impressions: 8000, 
          clicks: 2000, 
          conversions: 180, 
          ctr: 25.0, 
          conversionRate: 9.0, 
          costPerClick: 3.2,
          costPerConversion: 35.56
        };
      case 'email':
        return { 
          name: 'البريد الإلكتروني', 
          impressions: 5000, 
          clicks: 1200, 
          conversions: 150, 
          ctr: 24.0, 
          conversionRate: 12.5, 
          costPerClick: 0.8,
          costPerConversion: 6.4
        };
      case 'content':
        return { 
          name: 'التسويق بالمحتوى', 
          impressions: 7500, 
          clicks: 950, 
          conversions: 90, 
          ctr: 12.67, 
          conversionRate: 9.47, 
          costPerClick: 1.8,
          costPerConversion: 19.0
        };
      case 'influencer':
        return { 
          name: 'المؤثرين', 
          impressions: 15000, 
          clicks: 1800, 
          conversions: 110, 
          ctr: 12.0, 
          conversionRate: 6.11, 
          costPerClick: 4.5,
          costPerConversion: 73.64
        };
      default:
        return { 
          name: channelId, 
          impressions: 5000, 
          clicks: 800, 
          conversions: 60, 
          ctr: 16.0, 
          conversionRate: 7.5, 
          costPerClick: 2.0,
          costPerConversion: 26.67
        };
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
    

  // بيانات تحليل التكلفة والعائد
  const costAnalysisData = chartData.map(channel => ({
    name: channel.name,
    costPerClick: channel.costPerClick,
    costPerConversion: channel.costPerConversion,
    conversionRate: channel.conversionRate
  }));
  
  // بيانات تطور الأداء عبر الوقت (بيانات تجريبية)
  const trendsData = [
    { month: 'يناير', impressions: 8000, clicks: 1200, conversions: 90 },
    { month: 'فبراير', impressions: 9500, clicks: 1400, conversions: 105 },
    { month: 'مارس', impressions: 12000, clicks: 1800, conversions: 145 },
    { month: 'أبريل', impressions: 15000, clicks: 2200, conversions: 180 },
    { month: 'مايو', impressions: 18000, clicks: 2600, conversions: 210 },
    { month: 'يونيو', impressions: 21000, clicks: 3000, conversions: 250 }
  ];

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
        
        <Tabs defaultValue="performance" className="mt-6">
          <TabsList className="mb-4">
            <TabsTrigger value="performance">أداء القنوات</TabsTrigger>
            <TabsTrigger value="costs">تحليل التكلفة</TabsTrigger>
            <TabsTrigger value="trends">تطور الأداء</TabsTrigger>
          </TabsList>
          
          <TabsContent value="performance">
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
            
            <div className="mt-4 p-4 border rounded-md bg-blue-50">
              <h3 className="font-semibold mb-3">تحليل الأداء</h3>
              <div className="space-y-2">
                <div>
                  <h4 className="text-sm font-medium">أفضل أداء:</h4>
                  <p className="text-sm text-muted-foreground">
                    {(() => {
                      const bestChannel = chartData.reduce((prev, current) => 
                        (current.conversionRate > prev.conversionRate) ? current : prev
                      );
                      return `قناة ${bestChannel.name} تحقق أعلى معدل تحويل بنسبة ${bestChannel.conversionRate.toFixed(1)}%`;
                    })()}
                  </p>
                </div>
                <div>
                  <h4 className="text-sm font-medium">فرص التحسين:</h4>
                  <p className="text-sm text-muted-foreground">
                    {(() => {
                      const worstChannel = chartData.reduce((prev, current) => 
                        (current.conversionRate < prev.conversionRate) ? current : prev
                      );
                      return `قناة ${worstChannel.name} تحتاج إلى تحسين معدل التحويل الذي يبلغ حالياً ${worstChannel.conversionRate.toFixed(1)}%`;
                    })()}
                  </p>
                </div>
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="costs">
            <div className="h-80 pt-4">
              <ChartContainer
                config={{
                  costPerClick: { label: "تكلفة النقرة", color: "#0ea5e9" },
                  costPerConversion: { label: "تكلفة التحويل", color: "#f97316" },
                  conversionRate: { label: "معدل التحويل", color: "#29e45c" }
                }}
              >
                <ResponsiveContainer width="100%" height="100%">
                  <ComposedChart
                    data={costAnalysisData}
                    margin={{ top: 10, right: 10, left: 10, bottom: 40 }}
                  >
                    <XAxis 
                      dataKey="name" 
                      tick={{ fill: "#3e3f5f" }} 
                      angle={-45}
                      textAnchor="end"
                      tickMargin={10}
                    />
                    <YAxis yAxisId="left" tick={{ fill: "#3e3f5f" }} />
                    <YAxis yAxisId="right" orientation="right" tick={{ fill: "#3e3f5f" }} />
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <ChartTooltip
                      content={
                        <ChartTooltipContent formatter={(value, name) => {
                          if (typeof value === 'number') {
                            return [
                              name === "conversionRate" ? `${value.toFixed(1)}%` : `${value.toFixed(2)} ريال`,
                              name === "costPerClick" ? "تكلفة النقرة" : name === "costPerConversion" ? "تكلفة التحويل" : "معدل التحويل"
                            ];
                          } 
                          return [
                            `${value}`,
                            name === "costPerClick" ? "تكلفة النقرة" : name === "costPerConversion" ? "تكلفة التحويل" : "معدل التحويل"
                          ];
                        }}/>
                      }
                    />
                    <Bar yAxisId="left" dataKey="costPerClick" name="تكلفة النقرة" fill="var(--color-costPerClick)" radius={[4, 4, 0, 0]} />
                    <Bar yAxisId="left" dataKey="costPerConversion" name="تكلفة التحويل" fill="var(--color-costPerConversion)" radius={[4, 4, 0, 0]} />
                    <Line yAxisId="right" type="monotone" dataKey="conversionRate" name="معدل التحويل" stroke="var(--color-conversionRate)" strokeWidth={2} />
                    <Legend formatter={(value) => <span>{value}</span>} />
                  </ComposedChart>
                </ResponsiveContainer>
              </ChartContainer>
            </div>
            
            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 border rounded-md bg-muted/20">
                <h3 className="font-semibold mb-3">تحليل التكلفة</h3>
                <div className="space-y-3">
                  <div>
                    <h4 className="text-sm font-medium">أفضل قيمة:</h4>
                    <div className="flex justify-between mt-1">
                      <span className="text-sm">
                        {(() => {
                          const bestValueChannel = chartData.reduce((prev, current) => 
                            (current.costPerConversion < prev.costPerConversion) ? current : prev
                          );
                          return `${bestValueChannel.name}`;
                        })()}
                      </span>
                      <Badge variant="outline" className="text-green-600">
                        {(() => {
                          const bestValueChannel = chartData.reduce((prev, current) => 
                            (current.costPerConversion < prev.costPerConversion) ? current : prev
                          );
                          return `${safeToFixed(bestValueChannel.costPerConversion)} ريال/تحويل`;
                        })()}
                      </Badge>
                    </div>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium">الأعلى تكلفة:</h4>
                    <div className="flex justify-between mt-1">
                      <span className="text-sm">
                        {(() => {
                          const mostExpensiveChannel = chartData.reduce((prev, current) => 
                            (current.costPerConversion > prev.costPerConversion) ? current : prev
                          );
                          return `${mostExpensiveChannel.name}`;
                        })()}
                      </span>
                      <Badge variant="outline" className="text-red-600">
                        {(() => {
                          const mostExpensiveChannel = chartData.reduce((prev, current) => 
                            (current.costPerConversion > prev.costPerConversion) ? current : prev
                          );
                          return `${safeToFixed(mostExpensiveChannel.costPerConversion)} ريال/تحويل`;
                        })()}
                      </Badge>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="p-4 border rounded-md bg-blue-50">
                <h3 className="font-semibold mb-3">توصيات تحسين التكلفة</h3>
                <ul className="list-disc list-inside space-y-2 text-sm">
                  <li>
                    <span className="font-medium">تحسين استهداف الإعلانات:</span>{' '}
                    <span className="text-muted-foreground">التركيز على الفئات الأكثر استجابة لتحسين معدلات التحويل.</span>
                  </li>
                  <li>
                    <span className="font-medium">إعادة توزيع الميزانية:</span>{' '}
                    <span className="text-muted-foreground">زيادة الاستثمار في القنوات ذات التكلفة الأقل للتحويل.</span>
                  </li>
                  <li>
                    <span className="font-medium">تحسين منصات الهبوط:</span>{' '}
                    <span className="text-muted-foreground">تطوير صفحات الهبوط لزيادة معدلات التحويل وخفض التكلفة.</span>
                  </li>
                </ul>
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="trends">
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
                    <XAxis dataKey="month" tick={{ fill: "#3e3f5f" }} />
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
                    <Line type="monotone" dataKey="clicks" name="النقرات" stroke="var(--color-clicks)" strokeWidth={2} />
                    <Line type="monotone" dataKey="conversions" name="التحويلات" stroke="var(--color-conversions)" strokeWidth={2} />
                    <Legend formatter={(value) => <span>{value}</span>} />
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
                <div className="p-3 border rounded-md bg-green-50/50">
                  <h4 className="text-sm font-medium text-green-800">المشاهدات</h4>
                  <p className="text-2xl font-bold text-green-800">+162.5%</p>
                  <div className="flex items-center mt-1 text-xs text-green-700">
                    <TrendingUp className="h-3 w-3 ml-1" />
                    <span>نمو ممتاز خلال 6 أشهر</span>
                  </div>
                </div>
                <div className="p-3 border rounded-md bg-indigo-50/50">
                  <h4 className="text-sm font-medium text-indigo-800">النقرات</h4>
                  <p className="text-2xl font-bold text-indigo-800">+150%</p>
                  <div className="flex items-center mt-1 text-xs text-indigo-700">
                    <TrendingUp className="h-3 w-3 ml-1" />
                    <span>زيادة مستمرة</span>
                  </div>
                </div>
                <div className="p-3 border rounded-md bg-amber-50/50">
                  <h4 className="text-sm font-medium text-amber-800">التحويلات</h4>
                  <p className="text-2xl font-bold text-amber-800">+177.8%</p>
                  <div className="flex items-center mt-1 text-xs text-amber-700">
                    <TrendingUp className="h-3 w-3 ml-1" />
                    <span>معدل نمو أعلى من النقرات</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="mt-4 p-4 border rounded-md bg-blue-50">
              <h3 className="font-semibold mb-2">تحليل وتوصيات</h3>
              <p className="text-sm text-muted-foreground mb-2">
                تظهر البيانات نمواً مطرداً في جميع المؤشرات الرئيسية، مع ملاحظة أن معدل نمو التحويلات أعلى من معدل نمو النقرات، مما يشير إلى تحسن في جودة الزيارات والفعالية العامة للحملات.
              </p>
              <div className="mt-3 border-t pt-3">
                <h4 className="text-sm font-medium mb-2">الخطوات القادمة:</h4>
                <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
                  <li>الاستمرار في تحسين استهداف الجمهور لمواصلة رفع معدلات التحويل</li>
                  <li>زيادة الاستثمار في القنوات الأكثر نمواً خلال الفترة الأخيرة</li>
                  <li>تجربة استراتيجيات محتوى جديدة لتعزيز مشاركة الجمهور</li>
                </ul>
              </div>
            </div>
          </TabsContent>
        </Tabs>
        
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
