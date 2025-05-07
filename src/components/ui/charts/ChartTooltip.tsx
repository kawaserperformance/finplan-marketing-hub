
import * as React from "react"
import * as RechartsPrimitive from "recharts"

import { cn } from "@/lib/utils"
import { useChart } from "./ChartContext"
import { getPayloadConfigFromPayload } from "./utils"

const ChartTooltip = RechartsPrimitive.Tooltip

interface ChartTooltipContentProps extends React.HTMLAttributes<HTMLDivElement>,
  Pick<RechartsPrimitive.TooltipProps<any, any>, "payload" | "label"> {
  hideIcon?: boolean;
  nameKey?: string;
}

const ChartTooltipContent = React.forwardRef<
  HTMLDivElement,
  ChartTooltipContentProps
>(({ className, hideIcon = false, payload, label, nameKey, ...props }, ref) => {
  const { config } = useChart()

  if (!payload?.length) {
    return null
  }

  return (
    <div
      ref={ref}
      className={cn(
        "rounded-lg border bg-background p-1.5 shadow-sm",
        className
      )}
      {...props}
    >
      {label && (
        <div className="border-b px-3 py-2 font-medium">{label}</div>
      )}
      <div className="grid gap-1.5 p-3">
        {payload.map((item: any, index: number) => {
          const key = `${nameKey || item.dataKey || "value"}`
          const itemConfig = getPayloadConfigFromPayload(config, item, key)

          return (
            <div
              key={`${key}-${index}`}
              className={cn(
                "flex items-center gap-2 [&>svg]:h-4 [&>svg]:w-4 [&>svg]:text-muted-foreground"
              )}
            >
              {itemConfig?.icon && !hideIcon ? (
                <itemConfig.icon />
              ) : (
                <div
                  className="h-3 w-3 shrink-0 rounded-full"
                  style={{
                    backgroundColor: item.color,
                  }}
                />
              )}
              <span className="min-w-24 flex-1 font-medium text-muted-foreground">
                {itemConfig?.label ?? item.name ?? item.dataKey}
              </span>
              <span className="font-medium tabular-nums">
                {item.value}
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
})
ChartTooltipContent.displayName = "ChartTooltipContent"

export { ChartTooltip, ChartTooltipContent }
