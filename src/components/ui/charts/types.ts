
import { LucideIcon } from "lucide-react"

export interface ChartConfig {
  [key: string]: {
    label?: string
    color?: string
    icon?: LucideIcon
    theme?: {
      light?: string
      dark?: string
    }
  }
}

export const THEMES = {
  light: "",
  dark: ".dark",
}
