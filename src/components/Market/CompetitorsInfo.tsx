
import { CardDescription, CardHeader, CardTitle, Card, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { TrendingUp } from "lucide-react";

interface CompetitorsInfoProps {
  competitors: string;
  onChange: (value: string) => void;
}

const CompetitorsInfo = ({ competitors, onChange }: CompetitorsInfoProps) => {
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center space-x-2 space-x-reverse">
          <TrendingUp className="h-5 w-5 text-primary" />
          <CardTitle>المنافسون</CardTitle>
        </div>
        <CardDescription>
          حدد المنافسين الرئيسيين في السوق
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="competitors">وصف المنافسين</Label>
            <Textarea
              id="competitors"
              value={competitors}
              onChange={(e) => onChange(e.target.value)}
              placeholder="صف المنافسين الرئيسيين في السوق..."
              rows={5}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default CompetitorsInfo;
