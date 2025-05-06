
import { CardDescription, CardHeader, CardTitle, Card, CardContent } from "@/components/ui/card";
import { BarChart3 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface MarketSizeShareProps {
  marketSize: number;
  marketShare: number;
  onMarketSizeChange: (value: number) => void;
  onMarketShareChange: (value: number) => void;
}

const MarketSizeShare = ({
  marketSize,
  marketShare,
  onMarketSizeChange,
  onMarketShareChange
}: MarketSizeShareProps) => {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center space-x-2 space-x-reverse">
          <BarChart3 className="h-5 w-5 text-primary" />
          <CardTitle>حجم السوق والحصة السوقية</CardTitle>
        </div>
        <CardDescription>
          حدد حجم السوق المستهدف والحصة السوقية المتوقعة
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="market_size">حجم السوق (بالريال)</Label>
            <Input
              id="market_size"
              type="number"
              value={marketSize}
              onChange={(e) => onMarketSizeChange(parseFloat(e.target.value) || 0)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="market_share">الحصة السوقية المتوقعة (%)</Label>
            <Input
              id="market_share"
              type="number"
              min="0"
              max="100"
              value={marketShare}
              onChange={(e) => {
                const value = parseFloat(e.target.value);
                onMarketShareChange(value > 100 ? 100 : value < 0 ? 0 : value || 0);
              }}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default MarketSizeShare;
