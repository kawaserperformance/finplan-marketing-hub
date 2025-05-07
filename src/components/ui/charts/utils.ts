
import { ComponentConfig } from "./types"

export const getPayloadConfigFromPayload = (
  config: Record<string, ComponentConfig>,
  payload: Record<string, any>,
  key: string
) => {
  return config[key] ?? config[payload.name] ?? config[payload.dataKey] ?? {}
}
