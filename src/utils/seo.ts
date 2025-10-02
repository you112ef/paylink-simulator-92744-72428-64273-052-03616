import { InvoiceType } from '@/types/payment';

export const OG_IMAGES: Record<InvoiceType, string> = {
  'chalet': '/og-chalet.jpg',
  'aramex': '/og-aramex.jpg',
  'zajil': '/og-zajil.jpg',
  'tamara': '/og-tamara.jpg',
  'tent-sale': '/og-tent-sale.jpg',
  'tent-rental': '/og-tent-rental.jpg',
};

export const updateMetaTags = (invoiceType: InvoiceType, title: string, description: string) => {
  // Update title
  document.title = title;

  // Update OG image
  const ogImage = document.querySelector('meta[property="og:image"]');
  if (ogImage) {
    ogImage.setAttribute('content', window.location.origin + OG_IMAGES[invoiceType]);
  }

  // Update OG title
  const ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle) {
    ogTitle.setAttribute('content', title);
  }

  // Update OG description
  const ogDescription = document.querySelector('meta[property="og:description"]');
  if (ogDescription) {
    ogDescription.setAttribute('content', description);
  }

  // Update Twitter card image
  const twitterImage = document.querySelector('meta[name="twitter:image"]');
  if (twitterImage) {
    twitterImage.setAttribute('content', window.location.origin + OG_IMAGES[invoiceType]);
  }

  // Update Twitter title
  const twitterTitle = document.querySelector('meta[name="twitter:title"]');
  if (twitterTitle) {
    twitterTitle.setAttribute('content', title);
  }

  // Update Twitter description
  const twitterDescription = document.querySelector('meta[name="twitter:description"]');
  if (twitterDescription) {
    twitterDescription.setAttribute('content', description);
  }
};
