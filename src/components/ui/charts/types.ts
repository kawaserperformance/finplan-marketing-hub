
import { LucideIcon } from "lucide-react"

export type Theme = "light" | "dark"

export const THEMES: Record<Theme, string> = {
  light: ":root",
  dark: ".dark",
}

export interface ComponentConfig {
  theme?: {
    [key in Theme]?: string
  }
  color?: string
  icon?: LucideIcon
  label?: string
}

export type ChartConfig = Record<string, ComponentConfig>

