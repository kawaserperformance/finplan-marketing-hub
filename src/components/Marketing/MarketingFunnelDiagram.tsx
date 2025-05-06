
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
  bofuColor = "#ffde59", // Using brand yellow
}: MarketingFunnelDiagramProps) => {
  // Calculate relative heights based on percentages
  const totalHeight = 360; // Total height of funnel in pixels
  const tofuHeight = (tofuPercentage / 100) * totalHeight;
  const mofuHeight = (mofuPercentage / 100) * totalHeight;
  const bofuHeight = (bofuPercentage / 100) * totalHeight;

  return (
    <Card className="w-full">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg">القمع التسويقي</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col items-center space-y-0">
          {/* TOFU - Top of funnel */}
          <div className="relative" style={{ width: "100%", height: `${tofuHeight}px` }}>
            <div
              className="absolute top-0 left-0 right-0 flex items-center justify-center"
              style={{
                clipPath: "polygon(0 0, 100% 0, 92% 100%, 8% 100%)",
                backgroundColor: tofuColor,
                height: "100%",
              }}
            >
              <div className="flex flex-col items-center text-white pt-6">
                <Users size={32} className="mb-2" />
                <h3 className="font-bold text-lg">TOFU</h3>
                <p className="text-sm text-center mt-1">أعلى القمع</p>
                <p className="font-bold text-xl mt-1">{tofuPercentage}%</p>
              </div>
            </div>
          </div>

          {/* MOFU - Middle of funnel */}
          <div className="relative -mt-1" style={{ width: "85%", height: `${mofuHeight}px` }}>
            <div
              className="absolute top-0 left-0 right-0 flex items-center justify-center"
              style={{
                clipPath: "polygon(0 0, 100% 0, 88% 100%, 12% 100%)",
                backgroundColor: mofuColor,
                height: "100%",
              }}
            >
              <div className="flex flex-col items-center text-white">
                <MessageSquare size={28} className="mb-2" />
                <h3 className="font-bold text-lg">MOFU</h3>
                <p className="text-sm text-center mt-1">وسط القمع</p>
                <p className="font-bold text-xl mt-1">{mofuPercentage}%</p>
              </div>
            </div>
          </div>

          {/* BOFU - Bottom of funnel */}
          <div className="relative -mt-1" style={{ width: "70%", height: `${bofuHeight}px` }}>
            <div
              className="absolute top-0 left-0 right-0 flex items-center justify-center"
              style={{
                clipPath: "polygon(0 0, 100% 0, 80% 100%, 20% 100%)",
                backgroundColor: bofuColor,
                height: "100%",
              }}
            >
              <div className="flex flex-col items-center text-secondary">
                <ShoppingCart size={24} className="mb-2" />
                <h3 className="font-bold text-lg">BOFU</h3>
                <p className="text-sm text-center mt-1">أسفل القمع</p>
                <p className="font-bold text-xl mt-1">{bofuPercentage}%</p>
              </div>
            </div>
          </div>
          
          {/* Funnel explanation */}
          <div className="mt-6 pt-6 border-t w-full text-sm text-muted-foreground">
            <ul className="space-y-2">
              <li className="flex items-start">
                <div className="w-4 h-4 mt-1 ml-2 rounded-sm" style={{ backgroundColor: tofuColor }}></div>
                <div>
                  <p className="font-semibold">أعلى القمع (TOFU)</p>
                  <p>زيادة الوعي وجذب العملاء المحتملين</p>
                </div>
              </li>
              <li className="flex items-start">
                <div className="w-4 h-4 mt-1 ml-2 rounded-sm" style={{ backgroundColor: mofuColor }}></div>
                <div>
                  <p className="font-semibold">وسط القمع (MOFU)</p>
                  <p>تنمية العلاقة مع العملاء المحتملين وتثقيفهم</p>
                </div>
              </li>
              <li className="flex items-start">
                <div className="w-4 h-4 mt-1 ml-2 rounded-sm" style={{ backgroundColor: bofuColor }}></div>
                <div>
                  <p className="font-semibold">أسفل القمع (BOFU)</p>
                  <p>تحويل العملاء المحتملين إلى عملاء فعليين</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default MarketingFunnelDiagram;
