import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { LineChart, DollarSign, TrendingUp, BarChart2, Info } from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import CustomTooltip from '@/components/Financial/Charts/CustomTooltip';
import { Alert, AlertDescription } from "@/components/ui/alert";
import { InfoCircle } from "lucide-react";

interface MarketingROIAnalysisProps {
  budget: number;
  adCostPercentage: number;
  marketData?: any;
}

const MarketingROIAnalysis = ({ budget, adCostPercentage, marketData }: MarketingROIAnalysisProps) => {
  // حساب الإيرادات المتوقعة
  const expectedRevenue = adCostPercentage > 0 ? (budget * 100) / adCostPercentage : 0;
  
  // حساب العائد على الاستثمار (ROI)
  const calculateROI = () => {
    const estimatedProfit = expectedRevenue * 0.2; // تقدير هامش الربح 20%
    return budget > 0 ? ((estimatedProfit - budget) / budget) * 100 : 0;
  };
  
  const roi = calculateROI();
  
  // بيانات تجريبية لتوقع العائد على مدار 12 شهر
  const generateROIProjectionData = () => {
    const data = [];
    
    // تقدير نمو الإيرادات بافتراض زيادة 5% شهريًا
    let currentRevenue = expectedRevenue;
    let currentCosts = budget;
    const monthlyGrowthRate = 1.05;
    
    for (let i = 1; i <= 12; i++) {
      const profit = currentRevenue * 0.2;
      data.push({
        month: `شهر ${i}`,
        revenue: currentRevenue,
        costs: currentCosts,
        profit: profit,
      });
      
      // زيادة الإيرادات للشهر التالي
      currentRevenue = currentRevenue * monthlyGrowthRate;
      
      // زيادة التكاليف بمعدل أبطأ
      currentCosts = currentCosts * 1.02;
    }
    
    return data;
  };

  // معلومات حول تأثير السوق على العائد على الاستثمار
  const getMarketInsights = () => {
    if (!marketData) return null;

    const marketSize = marketData.market_size || 0;
    const marketShare = marketData.market_share || 0;
    
    if (marketSize === 0) return null;
    
    // حساب كثافة التسويق (نسبة ميزانية التسويق إلى حجم السوق)
    const marketingIntensity = (budget * 12 / marketSize) * 100;
    
    return {
      marketSize,
      marketShare,
      marketingIntensity,
      isHighIntensity: marketingIntensity > 5, // اعتبار كثافة التسويق عالية إذا تجاوزت 5% من حجم السوق
      isBelowAverage: roi < 50 // اعتبار العائد على الاستثمار منخفض إذا كان أقل من 50%
    };
  };

  const marketInsights = getMarketInsights();
  const roiProjection = generateROIProjectionData();
  
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center space-x-2 space-x-reverse">
          <LineChart className="h-5 w-5 text-primary" />
          <CardTitle>تحليل العائد على الاستثمار (ROI)</CardTitle>
        </div>
        <CardDescription>
          تحليل العائد المتوقع من استثمار ميزانية التسويق
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {marketData && (
          <Alert className="bg-blue-50">
            <TrendingUp className="h-4 w-4" />
            <AlertDescription className="text-sm">
              تكامل مع بيانات السوق: يستهدف التسويق سوقًا بحجم {marketData.market_size?.toLocaleString() || 'غير محدد'} ريال، 
              مع حصة سوقية حالية {marketData.market_share || 0}%.
            </AlertDescription>
          </Alert>
        )}
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-4 border rounded-lg bg-muted/20 flex flex-col">
            <span className="text-sm text-muted-foreground mb-1">ميزانية التسويق الشهرية</span>
            <span className="text-2xl font-bold flex items-center">
              <DollarSign className="h-5 w-5 text-muted-foreground ml-1" />
              {budget.toLocaleString()} ريال
            </span>
          </div>
          
          <div className="p-4 border rounded-lg bg-muted/20 flex flex-col">
            <span className="text-sm text-muted-foreground mb-1">الإيرادات المتوقعة شهرياً</span>
            <span className="text-2xl font-bold flex items-center">
              <TrendingUp className="h-5 w-5 text-green-500 ml-1" />
              {expectedRevenue.toLocaleString()} ريال
            </span>
          </div>
          
          <div className="p-4 border rounded-lg bg-muted/20 flex flex-col">
            <span className="text-sm text-muted-foreground mb-1">العائد على الاستثمار (ROI)</span>
            <span className={`text-2xl font-bold flex items-center ${
              roi > 100 ? 'text-green-600' : roi > 50 ? 'text-yellow-600' : 'text-red-600'
            }`}>
              <BarChart2 className="h-5 w-5 ml-1" />
              {roi.toFixed(1)}%
            </span>
          </div>
        </div>
        
        <div className="h-80">
          <h3 className="font-semibold mb-4">توقعات العائد على مدار 12 شهر</h3>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={roiProjection}
              margin={{ top: 10, right: 10, left: 10, bottom: 10 }}
            >
              <defs>
                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#29e45c" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#29e45c" stopOpacity={0.2} />
                </linearGradient>
                <linearGradient id="colorCosts" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#c60c0c" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#c60c0c" stopOpacity={0.2} />
                </linearGradient>
                <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#03062f" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#03062f" stopOpacity={0.2} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" tick={{ fill: '#3e3f5f' }} />
              <YAxis
                tick={{ fill: '#3e3f5f' }}
                tickFormatter={(value) => `${value.toLocaleString()}`}
              />
              <Tooltip content={<CustomTooltip formatter={(value) => `${value.toLocaleString()} ريال`} />} />
              <Legend formatter={(value) => {
                switch (value) {
                  case 'revenue': return 'الإيرادات';
                  case 'costs': return 'التكاليف';
                  case 'profit': return 'الأرباح';
                  default: return value;
                }
              }} />
              <Area 
                type="monotone" 
                dataKey="revenue" 
                name="revenue"
                stroke="#29e45c" 
                fillOpacity={1} 
                fill="url(#colorRevenue)" 
              />
              <Area 
                type="monotone" 
                dataKey="costs" 
                name="costs" 
                stroke="#c60c0c" 
                fillOpacity={1} 
                fill="url(#colorCosts)" 
              />
              <Area 
                type="monotone" 
                dataKey="profit" 
                name="profit" 
                stroke="#03062f" 
                fillOpacity={1} 
                fill="url(#colorProfit)" 
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        
        {marketInsights && (
          <div className="p-4 border rounded-md bg-blue-50">
            <h3 className="font-semibold mb-2 flex items-center">
              <InfoCircle className="h-4 w-4 ml-1" /> 
              رؤى تكاملية مع بيانات السوق
            </h3>
            <div className="space-y-2 text-sm">
              <p>
                كثافة التسويق: {marketInsights.marketingIntensity.toFixed(2)}% من حجم السوق
                {marketInsights.isHighIntensity && (
                  <span className="text-orange-600 mr-1">
                    (مرتفعة)
                  </span>
                )}
              </p>
              <p>
                العائد على الاستثمار: {roi.toFixed(1)}%
                {marketInsights.isBelowAverage && (
                  <span className="text-red-600 mr-1">
                    (أقل من المتوسط)
                  </span>
                )}
              </p>
              {marketInsights.isHighIntensity && marketInsights.isBelowAverage && (
                <p className="text-red-600">
                  تنبيه: كثافة التسويق مرتفعة مع عائد استثمار منخفض، يُنصح بإعادة النظر في استراتيجية التسويق.
                </p>
              )}
              {marketInsights.isHighIntensity && !marketInsights.isBelowAverage && (
                <p className="text-green-600">
                  استراتيجية عالية التكلفة ولكنها تحقق عائد استثمار جيد.
                </p>
              )}
              {!marketInsights.isHighIntensity && marketInsights.isBelowAverage && (
                <p className="text-yellow-600">
                  ميزانية التسويق معقولة ولكن العائد على الاستثمار منخفض، قد تحتاج إلى تحسين كفاءة القنوات.
                </p>
              )}
              {!marketInsights.isHighIntensity && !marketInsights.isBelowAverage && (
                <p className="text-green-600">
                  استراتيجية متوازنة: استثمار معقول مع عائد جيد.
                </p>
              )}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default MarketingROIAnalysis;
