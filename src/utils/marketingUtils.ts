
import { MarketingFormData } from "@/types/marketing";

/**
 * Updates a single field in the marketing form data
 */
export const updateFormDataField = (
  formData: MarketingFormData, 
  field: keyof MarketingFormData, 
  value: any
): MarketingFormData => {
  return {
    ...formData,
    [field]: value
  };
};

/**
 * Toggles a channel in the channels array
 */
export const toggleChannelInArray = (channels: string[], channelId: string): string[] => {
  if (channels.includes(channelId)) {
    return channels.filter(id => id !== channelId);
  } else {
    return [...channels, channelId];
  }
};
