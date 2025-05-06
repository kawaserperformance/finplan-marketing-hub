
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, Target, AlertCircle } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";

interface MarketDataSummaryProps {
  marketData: any;
}

const MarketDataSummary = ({ marketData }: MarketDataSummaryProps) => {
  if (!marketData || (
    !marketData.target_market && 
    !marketData.market_size && 
    !marketData.market_share && 
    !marketData.competitors
  )) {
    return (
      <Alert variant="default" className="mb-6 bg-amber-50 border-amber-200">
        <AlertCircle className="h-4 w-4 text-amber-500" />
        <AlertDescription>
          لم يتم تعريف بيانات السوق بعد. قم بإضافة معلومات السوق من صفحة "السوق المستهدف" لتحسين فعالية استراتيجية التسويق.
        </AlertDescription>
      </Alert>
    );
  }

  return (
    <Card className="mb-6">
      <CardHeader>
        <div className="flex items-center space-x-2 space-x-reverse">
          <Users className="h-5 w-5 text-primary" />
          <CardTitle>بيانات السوق المتكاملة</CardTitle>
        </div>
        <CardDescription>
          معلومات السوق المستهدف التي تؤثر على استراتيجية التسويق
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="border rounded-lg p-4 bg-slate-50">
            <div className="flex items-center mb-2">
              <Target className="h-4 w-4 text-primary ml-2" />
              <h3 className="font-medium">السوق المستهدف</h3>
            </div>
            <p className="text-sm">{marketData.target_market || 'غير محدد'}</p>
          </div>
          
          <div className="border rounded-lg p-4 bg-slate-50">
            <div className="flex items-center mb-2">
              <Users className="h-4 w-4 text-primary ml-2" />
              <h3 className="font-medium">المنافسين</h3>
            </div>
            <p className="text-sm">{marketData.competitors || 'غير محدد'}</p>
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-4 mt-4">
          <div className="border rounded-lg p-4 bg-slate-50">
            <div className="flex flex-col">
              <span className="text-sm text-muted-foreground">حجم السوق</span>
              <span className="text-xl font-bold">
                {marketData.market_size ? `${marketData.market_size.toLocaleString()} ريال` : 'غير محدد'}
              </span>
            </div>
          </div>
          
          <div className="border rounded-lg p-4 bg-slate-50">
            <div className="flex flex-col">
              <span className="text-sm text-muted-foreground">الحصة السوقية</span>
              <span className="text-xl font-bold">
                {marketData.market_share ? `${marketData.market_share}%` : 'غير محدد'}
              </span>
            </div>
          </div>
        </div>
        
        <div className="mt-4 p-3 bg-blue-50 rounded-md border border-blue-100">
          <p className="text-sm">
            <span className="font-semibold text-blue-800">توصية:</span> يجب أن تستهدف استراتيجية التسويق زيادة الحصة السوقية 
            {marketData.market_share && ` من ${marketData.market_share}% إلى ${Math.min(marketData.market_share * 1.2, 100).toFixed(1)}%`} 
            من خلال التركيز على مزايا المنتج التنافسية.
          </p>
        </div>
      </CardContent>
    </Card>
  );
};

export default MarketDataSummary;
