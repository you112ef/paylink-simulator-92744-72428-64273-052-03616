export const generateToken = (): string => {
  return Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
};

export const generateOTP = (): string => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

import { CURRENCIES, getDefaultCurrency } from './currency';

export const formatCurrency = (amount: number, currencyCode?: string): string => {
  const currency = currencyCode || getDefaultCurrency();
  const currencyInfo = CURRENCIES[currency as keyof typeof CURRENCIES];
  
  // Format with 3 decimal places for KWD, OMR, BHD (they use 1000 fils/baisa)
  const decimals = ['KWD', 'OMR', 'BHD'].includes(currency) ? 3 : 2;
  
  const formatted = new Intl.NumberFormat('ar-AE', {
    style: 'decimal',
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(amount);
  
  return `${currencyInfo.symbol} ${formatted}`;
};

export const formatCardNumber = (value: string): string => {
  const cleaned = value.replace(/\s/g, '');
  const match = cleaned.match(/.{1,4}/g);
  return match ? match.join(' ') : cleaned;
};

export const formatExpiry = (value: string): string => {
  const cleaned = value.replace(/\D/g, '');
  if (cleaned.length >= 2) {
    return cleaned.substring(0, 2) + '/' + cleaned.substring(2, 4);
  }
  return cleaned;
};
