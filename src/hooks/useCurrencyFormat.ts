
import { useCurrency } from '@/contexts/CurrencyContext';

export const useCurrencyFormat = () => {
  const { formatCurrency, currency, currencySymbol } = useCurrency();

  return {
    format: (amount: number) => formatCurrency(amount),
    currency,
    symbol: currencySymbol
  };
};

export default useCurrencyFormat;
