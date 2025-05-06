
import { ReactNode } from "react";
import { Card, CardContent } from "@/components/ui/card";

interface StatCardProps {
  icon: ReactNode;
  title: string;
  value: string;
  description?: string; // Make description optional
  trend?: number; // Make trend optional
}

const StatCard = ({ icon, title, value, description, trend }: StatCardProps) => {
  return (
    <Card>
      <CardContent className="pt-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="rounded-full w-10 h-10 flex items-center justify-center bg-primary/10 text-primary">
              {icon}
            </div>
            <div>
              <p className="text-muted-foreground">{title}</p>
              {description && <p className="text-xs text-muted-foreground">{description}</p>}
            </div>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold">{value}</p>
            {trend !== undefined && (
              <p className={`text-xs ${trend >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                {trend >= 0 ? '↑' : '↓'} {Math.abs(trend)}%
              </p>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default StatCard;
