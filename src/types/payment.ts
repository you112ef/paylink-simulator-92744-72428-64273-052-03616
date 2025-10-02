export type InvoiceType = 'chalet' | 'aramex' | 'tent-sale' | 'tent-rental' | 'zajil' | 'tamara';

export interface PaymentLink {
  id: string;
  token: string;
  title: string;
  amount: number;
  currency: string;
  description: string;
  status: 'pending' | 'paid';
  createdAt: string;
  invoiceType: InvoiceType;
  chaletId?: string; // For chalet bookings
  checkInDate?: string;
  checkOutDate?: string;
  nights?: number;
}

export interface PaymentSession {
  token: string;
  otp: string;
  cardNumber: string;
  cardName: string;
  expiryDate: string;
}
