import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertCircle, DollarSign, TrendingUp, BarChart2 } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ReferenceLine } from 'recharts';
import { MarketingFormData } from "@/types/marketing";
import CustomTooltip from '@/components/Financial/Charts/CustomTooltip';
import { useCurrencyFormat } from '@/hooks/useCurrencyFormat';

interface MarketingFinancialIntegrationProps {
  marketingData: MarketingFormData;
  marketData: any;
  expectedRevenue: number;
}

const MarketingFinancialIntegration = ({ 
  marketingData, 
  marketData, 
  expectedRevenue 
}: MarketingFinancialIntegrationProps) => {
  const { format } = useCurrencyFormat();

  // تقدير نقطة التعادل (عدد الشهور للوصول إلى العائد المطلوب)
  const estimateBreakEven = () => {
    const monthlyProfit = expectedRevenue * 0.2; // تقدير 20% هامش ربح
    const monthlyMarketingCost = marketingData.budget;
    
    // تقدير الاستثمار الأولي الإجمالي (10 أضعاف الميزانية الشهرية كتقدير)
    const initialInvestment = monthlyMarketingCost * 10;
    
    // عدد الشهور اللازمة لاسترداد رأس المال
    const breakEvenMonths = Math.ceil(initialInvestment / monthlyProfit);
    
    return {
      initialInvestment,
      breakEvenMonths,
      monthlyProfit
    };
  };
  
  const breakEvenData = estimateBreakEven();
  
  // إنشاء بيانات تدفق الأرباح التراكمية
  const generateCumulativeProfitData = () => {
    const data = [];
    let cumulativeProfit = -breakEvenData.initialInvestment;
    const monthlyRevenue = expectedRevenue;
    const monthlyExpenses = marketingData.budget;
    const monthlyProfit = monthlyRevenue * 0.2 - monthlyExpenses;
    
    for (let i = 1; i <= 24; i++) {
      cumulativeProfit += monthlyProfit;
      
      data.push({
        month: i,
        profit: cumulativeProfit,
      });
    }
    
    return data;
  };
  
  const cumulativeProfitData = generateCumulativeProfitData();
  
  // بيانات المقارنة بين الاستراتيجيات المختلفة
  const strategiesData = [
    { 
      name: 'الاستراتيجية الحالية', 
      budget: marketingData.budget,
      expectedRevenue,
      roi: 50, // تقدير للعائد على الاستثمار
      risk: 'متوسطة'
    },
    { 
      name: 'استراتيجية متحفظة', 
      budget: marketingData.budget * 0.7,
      expectedRevenue: expectedRevenue * 0.6,
      roi: 30,
      risk: 'منخفضة'
    },
    { 
      name: 'استراتيجية توسعية', 
      budget: marketingData.budget * 1.5,
      expectedRevenue: expectedRevenue * 1.8,
      roi: 80,
      risk: 'عالية'
    },
  ];

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center space-x-2 space-x-reverse">
          <DollarSign className="h-5 w-5 text-primary" />
          <CardTitle>التكامل المالي لاستراتيجية التسويق</CardTitle>
        </div>
        <CardDescription>
          تحليل التوقعات والأثر المالي لاستراتيجية التسويق
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {breakEvenData.breakEvenMonths > 0 ? (
          <Alert className="bg-blue-50">
            <TrendingUp className="h-4 w-4" />
            <AlertDescription className="text-sm">
              تحليل نقطة التعادل: من المتوقع تحقيق نقطة التعادل بعد {breakEvenData.breakEvenMonths} شهر، 
              بمتوسط ربح شهري {format(breakEvenData.monthlyProfit)}.
            </AlertDescription>
          </Alert>
        ) : (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              لم يتم إدخال بيانات كافية لحساب نقطة التعادل
            </AlertDescription>
          </Alert>
        )}
        
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <div className="mb-3">
              <h3 className="font-medium mb-1">التدفق النقدي التراكمي</h3>
              <p className="text-sm text-muted-foreground">
                توقعات التدفق النقدي على مدار 24 شهر
              </p>
            </div>
            
            <div className="h-72 border rounded-lg p-4">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={cumulativeProfitData}
                  margin={{ top: 10, right: 10, left: 10, bottom: 10 }}
                >
                  <defs>
                    <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#29e45c" stopOpacity={0.8} />
                      <stop offset="95%" stopColor="#29e45c" stopOpacity={0.2} />
                    </linearGradient>
                  </defs>
                  <XAxis 
                    dataKey="month" 
                    tick={{ fill: '#3e3f5f' }}
                    label={{ value: 'الشهر', position: 'insideBottom', offset: -5 }}  
                  />
                  <YAxis 
                    tick={{ fill: '#3e3f5f' }}
                    tickFormatter={(value) => `${value >= 0 ? '+' : ''}${value.toLocaleString()}`}
                    label={{ value: 'الربح التراكمي', angle: -90, position: 'insideLeft', style: { textAnchor: 'middle' } }}
                  />
                  <CartesianGrid strokeDasharray="3 3" />
                  <Tooltip content={<CustomTooltip formatter={(value) => format(value)} />} />
                  <Legend />
                  <ReferenceLine y={0} stroke="#000" strokeDasharray="3 3" />
                  <ReferenceLine 
                    x={breakEvenData.breakEvenMonths} 
                    stroke="red" 
                    strokeDasharray="3 3" 
                    label={{ value: 'نقطة التعادل', position: 'top' }} 
                  />
                  <Area
                    type="monotone"
                    dataKey="profit"
                    name="الربح التراكمي"
                    stroke="#29e45c"
                    fillOpacity={1}
                    fill="url(#colorProfit)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
          
          <div>
            <div className="mb-3">
              <h3 className="font-medium mb-1">مقارنة الاستراتيجيات المالية</h3>
              <p className="text-sm text-muted-foreground">
                مقارنة النتائج المالية المتوقعة للاستراتيجيات المختلفة
              </p>
            </div>
            
            <div className="border rounded-lg overflow-hidden">
              <table className="w-full">
                <thead className="bg-muted/20">
                  <tr>
                    <th className="p-3 text-right text-sm font-medium">الاستراتيجية</th>
                    <th className="p-3 text-right text-sm font-medium">الميزانية</th>
                    <th className="p-3 text-right text-sm font-medium">الإيرادات المتوقعة</th>
                    <th className="p-3 text-right text-sm font-medium">ROI</th>
                    <th className="p-3 text-right text-sm font-medium">المخاطرة</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {strategiesData.map((strategy, index) => (
                    <tr key={index} className={index === 0 ? "bg-blue-50" : ""}>
                      <td className="p-3 text-sm">{strategy.name}</td>
                      <td className="p-3 text-sm">{format(strategy.budget)}</td>
                      <td className="p-3 text-sm">{format(strategy.expectedRevenue)}</td>
                      <td className={`p-3 text-sm font-medium ${
                        strategy.roi > 70 ? 'text-green-600' : 
                        strategy.roi > 40 ? 'text-amber-600' : 
                        'text-red-600'
                      }`}>
                        {strategy.roi}%
                      </td>
                      <td className="p-3 text-sm">{strategy.risk}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            <div className="mt-4 p-3 bg-green-50 rounded-md border border-green-100">
              <p className="text-sm">
                <span className="font-semibold text-green-800">توصية مالية:</span> بناءً على التوقعات المالية، يُنصح بالالتزام بالاستراتيجية الحالية مع زيادة تدريجية في الميزانية بنسبة 10% كل ربع سنة مع مراقبة ROI.
              </p>
              <div className="mt-2 grid grid-cols-2 gap-4">
                <div className="text-center">
                  <span className="text-xs text-muted-foreground">فترة الاسترداد</span>
                  <p className="font-semibold">{breakEvenData.breakEvenMonths} شهر</p>
                </div>
                <div className="text-center">
                  <span className="text-xs text-muted-foreground">معدل النمو السنوي المتوقع</span>
                  <p className="font-semibold">15-20%</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default MarketingFinancialIntegration;
