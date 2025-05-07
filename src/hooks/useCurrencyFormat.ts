
import { useCurrency } from '@/contexts/CurrencyContext';

export const useCurrencyFormat = () => {
  const { formatCurrency, currency, currencySymbol } = useCurrency();

  return {
    format: (amount: number) => {
      // Handle undefined, null, or NaN values
      if (amount === undefined || amount === null || isNaN(amount)) {
        return formatCurrency(0);
      }
      return formatCurrency(amount);
    },
    currency,
    symbol: currencySymbol
  };
};

export default useCurrencyFormat;
