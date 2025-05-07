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
  tofuColor = "#29e45c",
  // Using brand green
  mofuColor = "#03062f",
  // Using brand blue
  bofuColor = "#ffde59" // Using brand yellow
}: MarketingFunnelDiagramProps) => {
  // Calculate relative heights based on percentages
  const totalHeight = 360; // Total height of funnel in pixels
  const tofuHeight = tofuPercentage / 100 * totalHeight;
  const mofuHeight = mofuPercentage / 100 * totalHeight;
  const bofuHeight = bofuPercentage / 100 * totalHeight;
  return;
};
export default MarketingFunnelDiagram;