
import { useCurrency } from '@/contexts/CurrencyContext';

export const useCurrencyFormat = () => {
  const { formatCurrency, currency, currencySymbol } = useCurrency();

  const format = (amount: number | null | undefined): string => {
    // Handle undefined, null, or NaN values
    if (amount === undefined || amount === null || isNaN(amount)) {
      return formatCurrency(0);
    }
    return formatCurrency(amount);
  };
  
  return {
    format,
    currency,
    symbol: currencySymbol
  };
};

export default useCurrencyFormat;
