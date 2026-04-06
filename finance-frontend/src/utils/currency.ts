/**
 * Currency formatting utility for Indian Rupees (INR)
 */

export const CURRENCY_SYMBOL = '₹';
export const CURRENCY_CODE = 'INR';

/**
 * Format a number as Indian Rupees
 * @param amount The amount to format
 * @param includeSymbol Whether to include the rupee symbol (default: true)
 * @returns Formatted currency string
 */
export const formatCurrency = (amount: number | string, includeSymbol: boolean = true): string => {
  const numAmount = Number(amount);
  const formattedAmount = numAmount.toFixed(2);
  
  if (includeSymbol) {
    return `${CURRENCY_SYMBOL}${formattedAmount}`;
  }
  return formattedAmount;
};

/**
 * Format currency with sign for income/expense
 * @param amount The amount to format
 * @param type 'INCOME' or 'EXPENSE'
 * @returns Formatted currency string with sign
 */
export const formatCurrencyWithSign = (amount: number | string, type: 'INCOME' | 'EXPENSE'): string => {
  const sign = type === 'INCOME' ? '+' : '-';
  return `${sign}${formatCurrency(amount)}`;
};

/**
 * Format currency for chart labels
 * @param label The label text
 * @param value The amount value
 * @returns Formatted label with currency
 */
export const formatChartLabel = (label: string, value: number | string): string => {
  return `${label}: ${formatCurrency(value)}`;
};
