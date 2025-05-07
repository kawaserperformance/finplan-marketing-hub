
import { Currency } from "@/contexts/CurrencyContext";

export const getCurrencySymbol = (currencyCode: Currency): string => {
  const symbols: Record<Currency, string> = {
    'SAR': 'ر.س',
    'USD': '$',
    'EUR': '€',
    'AED': 'د.إ',
    'KWD': 'د.ك',
    'QAR': 'ر.ق',
    'BHD': 'د.ب',
    'OMR': 'ر.ع',
    'EGP': 'ج.م'
  };
  
  return symbols[currencyCode] || 'ر.س';
};

export const formatCurrency = (amount: number | null | undefined, currency: Currency): string => {
  // Handle undefined, null or NaN values
  if (amount === undefined || amount === null || isNaN(amount)) {
    return `0 ${getCurrencySymbol(currency)}`;
  }
  
  // Use safer method to format the amount
  const symbol = getCurrencySymbol(currency);
  let formattedAmount;
  
  try {
    // Try Arabic locale
    formattedAmount = amount.toLocaleString('ar-SA');
  } catch (e) {
    // Fallback to simpler formatting if locale is not supported
    formattedAmount = amount.toLocaleString();
  }
  
  // In RTL languages, the currency symbol usually comes after the amount
  return `${formattedAmount} ${symbol}`;
};

// Helper function to convert between currencies (simplified for now)
export const convertCurrency = (amount: number | null | undefined, fromCurrency: Currency, toCurrency: Currency): number => {
  // Safely handle edge cases
  if (amount === undefined || amount === null || isNaN(amount)) {
    return 0;
  }
  
  // This is a simplified implementation. In a real app, you would use exchange rates
  return amount;
};
