
// هذا الملف لم يعد مستخدمًا - نعيد توجيهه إلى مزود السمات المخصص لدينا
import { ThemeProvider as CustomThemeProvider } from "@/contexts/ThemeContext";
import type { ReactNode } from "react";

type ThemeProviderProps = {
  children: ReactNode;
  defaultTheme?: string;
  [key: string]: any;
};

export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  // إعادة توجيه إلى مزود السمات المخصص
  return <CustomThemeProvider>{children}</CustomThemeProvider>;
}
