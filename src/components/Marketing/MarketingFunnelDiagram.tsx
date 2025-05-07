
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, MessageSquare, ShoppingCart } from "lucide-react";

interface MarketingFunnelDiagramProps {
  tofuPercentage: number;
  mofuPercentage: number;
  bofuPercentage: number;
  tofuColor?: string;
  mofuColor?: string;
  bofuColor?: string;
}

const MarketingFunnelDiagram = ({
  tofuPercentage = 40,
  mofuPercentage = 30,
  bofuPercentage = 30,
  tofuColor = "#29e45c", // Using brand green
  mofuColor = "#03062f", // Using brand blue
  bofuColor = "#ffde59" // Using brand yellow
}: MarketingFunnelDiagramProps) => {
  // Calculate relative heights based on percentages
  const totalHeight = 360; // Total height of funnel in pixels
  const tofuHeight = tofuPercentage / 100 * totalHeight;
  const mofuHeight = mofuPercentage / 100 * totalHeight;
  const bofuHeight = bofuPercentage / 100 * totalHeight;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Users className="h-5 w-5" />
          قمع التسويق
        </CardTitle>
      </CardHeader>
      <CardContent className="flex justify-center">
        <div className="relative w-full max-w-md h-[360px] flex flex-col">
          {/* TOFU - Top of funnel */}
          <div 
            className="relative w-full rounded-t-lg transition-all duration-500 ease-in-out flex items-center justify-center text-white"
            style={{ 
              height: `${tofuHeight}px`, 
              backgroundColor: tofuColor,
            }}
          >
            <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center">
              <Users className="h-8 w-8 mb-1" />
              <p className="text-sm font-medium">أعلى القمع (TOFU)</p>
              <p className="text-lg font-bold">{tofuPercentage}%</p>
              <p className="text-xs opacity-75">الوعي بالعلامة التجارية</p>
            </div>
          </div>
          
          {/* MOFU - Middle of funnel */}
          <div 
            className="relative w-[85%] mx-auto transition-all duration-500 ease-in-out flex items-center justify-center text-white"
            style={{ 
              height: `${mofuHeight}px`, 
              backgroundColor: mofuColor,
            }}
          >
            <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center">
              <MessageSquare className="h-8 w-8 mb-1" />
              <p className="text-sm font-medium">منتصف القمع (MOFU)</p>
              <p className="text-lg font-bold">{mofuPercentage}%</p>
              <p className="text-xs opacity-75">تقييم المنتج</p>
            </div>
          </div>
          
          {/* BOFU - Bottom of funnel */}
          <div 
            className="relative w-[70%] mx-auto rounded-b-lg transition-all duration-500 ease-in-out flex items-center justify-center text-white"
            style={{ 
              height: `${bofuHeight}px`, 
              backgroundColor: bofuColor,
            }}
          >
            <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center">
              <ShoppingCart className="h-8 w-8 mb-1" />
              <p className="text-sm font-medium">أسفل القمع (BOFU)</p>
              <p className="text-lg font-bold">{bofuPercentage}%</p>
              <p className="text-xs opacity-75">تحويل وشراء</p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default MarketingFunnelDiagram;
