export type CurrencyType = 'AED' | 'KWD' | 'OMR' | 'BHD' | 'SAR';

export const CURRENCIES: Record<CurrencyType, { code: string; name: string; symbol: string }> = {
  AED: { code: 'AED', name: 'درهم إماراتي', symbol: 'د.إ' },
  SAR: { code: 'SAR', name: 'ريال سعودي', symbol: 'ر.س' },
  KWD: { code: 'KWD', name: 'دينار كويتي', symbol: 'د.ك' },
  OMR: { code: 'OMR', name: 'ريال عماني', symbol: 'ر.ع' },
  BHD: { code: 'BHD', name: 'دينار بحريني', symbol: 'د.ب' },
};

export const getDefaultCurrency = (): CurrencyType => {
  const stored = localStorage.getItem('preferred_currency') as CurrencyType | null;
  return stored && stored in CURRENCIES ? stored : 'AED';
};

export const setDefaultCurrency = (currency: CurrencyType): void => {
  localStorage.setItem('preferred_currency', currency);
};

export const formatCurrency = (amount: number, currencyCode: CurrencyType): string => {
  const currency = CURRENCIES[currencyCode];
  return `${amount.toFixed(3)} ${currency.symbol}`;
};
