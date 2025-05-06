
import { CardDescription, CardHeader, CardTitle, Card, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Users } from "lucide-react";

interface MarketTargetInfoProps {
  targetMarket: string;
  onChange: (value: string) => void;
}

const MarketTargetInfo = ({ targetMarket, onChange }: MarketTargetInfoProps) => {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center space-x-2 space-x-reverse">
          <Users className="h-5 w-5 text-primary" />
          <CardTitle>السوق المستهدف</CardTitle>
        </div>
        <CardDescription>
          صف السوق المستهدف لنشاطك التجاري
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="target_market">وصف السوق المستهدف</Label>
            <Textarea
              id="target_market"
              value={targetMarket}
              onChange={(e) => onChange(e.target.value)}
              placeholder="صف السوق المستهدف لنشاطك التجاري..."
              rows={5}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default MarketTargetInfo;
