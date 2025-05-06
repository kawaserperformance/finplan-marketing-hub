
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

/**
 * Updates funnel percentage for a specific stage while maintaining total at 100%
 */
export const updateFunnelStagePercentage = (
  formData: MarketingFormData,
  stage: string,
  value: number
): MarketingFormData => {
  // Calculate current total without selected stage
  let currentTotal = 0;
  
  if (stage !== 'tofu') currentTotal += formData.tofu_percentage;
  if (stage !== 'mofu') currentTotal += formData.mofu_percentage;
  if (stage !== 'bofu') currentTotal += formData.bofu_percentage;
  
  // Ensure total doesn't exceed 100%
  const maxAllowed = 100 - currentTotal;
  const newValue = Math.min(value, maxAllowed);
  
  // Create a new form data object with the updated stage value
  const updatedFormData = { 
    ...formData, 
  } as MarketingFormData;
  
  // Set the updated stage value with proper typing
  if (stage === 'tofu') {
    updatedFormData.tofu_percentage = newValue;
  } else if (stage === 'mofu') {
    updatedFormData.mofu_percentage = newValue;
  } else if (stage === 'bofu') {
    updatedFormData.bofu_percentage = newValue;
  }
  
  // Adjust other percentages to maintain total of 100%
  const remainingPercentage = 100 - (newValue + currentTotal);
  if (remainingPercentage > 0) {
    const otherStages = ['tofu', 'mofu', 'bofu'].filter(s => s !== stage);
    const perStageAdjustment = remainingPercentage / otherStages.length;
    
    otherStages.forEach(s => {
      if (s === 'tofu') {
        updatedFormData.tofu_percentage = formData.tofu_percentage + perStageAdjustment;
      } else if (s === 'mofu') {
        updatedFormData.mofu_percentage = formData.mofu_percentage + perStageAdjustment;
      } else if (s === 'bofu') {
        updatedFormData.bofu_percentage = formData.bofu_percentage + perStageAdjustment;
      }
    });
  }
  
  return updatedFormData;
};
