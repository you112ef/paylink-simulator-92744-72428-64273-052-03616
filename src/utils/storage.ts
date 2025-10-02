import { PaymentLink } from '@/types/payment';

const STORAGE_KEY = 'payment_links';

export const getPaymentLinks = (): PaymentLink[] => {
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored ? JSON.parse(stored) : [];
};

export const savePaymentLink = (link: PaymentLink): void => {
  const links = getPaymentLinks();
  links.push(link);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(links));
};

export const getPaymentLinkByToken = (token: string): PaymentLink | null => {
  const links = getPaymentLinks();
  return links.find(link => link.token === token) || null;
};

export const updatePaymentLinkStatus = (token: string, status: 'pending' | 'paid'): void => {
  const links = getPaymentLinks();
  const updatedLinks = links.map(link => 
    link.token === token ? { ...link, status } : link
  );
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedLinks));
};
