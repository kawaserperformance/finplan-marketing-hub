
import React from "react";
import { 
  BarChart2, 
  FileBarChart, 
  LineChart, 
  ChartPie, 
  ChartArea,
  Settings,
  Users,
  Database,
  PlusCircle,
  Package,
  LayoutDashboard,
  Calculator,
  TrendingUp
} from "lucide-react";

export interface NavItem {
  path: string;
  label: string;
  icon: JSX.Element;
}

export const getMainNavItems = (): NavItem[] => [
  { path: "/dashboard", label: "لوحة المعلومات", icon: <LayoutDashboard className="h-5 w-5" /> },
  { path: "/dashboard/products", label: "المنتجات", icon: <Package className="h-5 w-5" /> },
  { path: "/dashboard/market", label: "معلومات السوق", icon: <Users className="h-5 w-5" /> },
  { path: "/dashboard/financial", label: "التحليل المالي", icon: <LineChart className="h-5 w-5" /> },
  { path: "/dashboard/marketing", label: "استراتيجية التسويق", icon: <ChartPie className="h-5 w-5" /> },
  { path: "/dashboard/parameters", label: "معلمات النشاط", icon: <Database className="h-5 w-5" /> },
  { path: "/dashboard/breakeven", label: "نقطة التعادل", icon: <TrendingUp className="h-5 w-5" /> },
  { path: "/dashboard/reports", label: "التقارير", icon: <FileBarChart className="h-5 w-5" /> },
  { path: "/dashboard/analytics", label: "التحليلات", icon: <ChartArea className="h-5 w-5" /> },
  { path: "/dashboard/tools", label: "الأدوات المساعدة", icon: <Calculator className="h-5 w-5" /> },
];

export const getSecondaryNavItems = (): NavItem[] => [
  { path: "/dashboard/settings", label: "الإعدادات", icon: <Settings className="h-5 w-5" /> },
  { path: "/dashboard/new-business", label: "إضافة نشاط", icon: <PlusCircle className="h-5 w-5" /> },
];
