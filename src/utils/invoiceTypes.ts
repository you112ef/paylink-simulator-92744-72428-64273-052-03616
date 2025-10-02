import { InvoiceType } from '@/types/payment';
import bannerChalet from '@/assets/banner-chalet.jpg';
import bannerAramex from '@/assets/banner-aramex.jpg';
import bannerTentSale from '@/assets/banner-tent-sale.jpg';
import bannerTentRental from '@/assets/banner-tent-rental.jpg';
import bannerZajil from '@/assets/banner-zajil.jpg';
import bannerTamara from '@/assets/banner-tamara.jpg';

export const INVOICE_TYPES: Record<InvoiceType, {
  label: string;
  banner: string;
  primaryColor: string;
  accentColor: string;
  description: string;
}> = {
  'chalet': {
    label: 'حجز شاليه',
    banner: bannerChalet,
    primaryColor: 'hsl(var(--chalet-primary))',
    accentColor: 'hsl(var(--chalet-accent))',
    description: 'حجز شاليه سياحي فاخر مع إطلالات طبيعية'
  },
  'aramex': {
    label: 'أرامكس للشحن',
    banner: bannerAramex,
    primaryColor: 'hsl(var(--aramex-primary))',
    accentColor: 'hsl(var(--aramex-accent))',
    description: 'خدمة شحن أرامكس السريع والموثوق'
  },
  'tent-sale': {
    label: 'بيع خيم',
    banner: bannerTentSale,
    primaryColor: 'hsl(var(--tent-sale-primary))',
    accentColor: 'hsl(var(--tent-sale-accent))',
    description: 'خيم تخييم عالية الجودة للمغامرات'
  },
  'tent-rental': {
    label: 'تأجير خيم',
    banner: bannerTentRental,
    primaryColor: 'hsl(var(--tent-rental-primary))',
    accentColor: 'hsl(var(--tent-rental-accent))',
    description: 'تأجير خيم فاخرة للمناسبات والأفراح'
  },
  'zajil': {
    label: 'زاجل إكسبريس',
    banner: bannerZajil,
    primaryColor: 'hsl(var(--zajil-primary))',
    accentColor: 'hsl(var(--zajil-accent))',
    description: 'خدمة توصيل زاجل السريعة'
  },
  'tamara': {
    label: 'تمارا - قسّمها على 4',
    banner: bannerTamara,
    primaryColor: 'hsl(var(--tamara-primary))',
    accentColor: 'hsl(var(--tamara-accent))',
    description: 'اشتر الآن وادفع لاحقاً مع تمارا'
  }
};

export const getInvoiceTypeColors = (invoiceType: InvoiceType) => {
  return INVOICE_TYPES[invoiceType];
};
