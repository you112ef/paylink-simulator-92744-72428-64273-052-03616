import { InvoiceType } from '@/types/payment';
import { getInvoiceTypeColors } from '@/utils/invoiceTypes';

interface InvoiceBannerProps {
  invoiceType: InvoiceType;
  title: string;
}

export const InvoiceBanner = ({ invoiceType, title }: InvoiceBannerProps) => {
  const typeInfo = getInvoiceTypeColors(invoiceType);

  return (
    <div className="relative w-full h-56 overflow-hidden">
      <img 
        src={typeInfo.banner} 
        alt={typeInfo.label}
        className="w-full h-full object-cover"
      />
      <div 
        className="absolute inset-0 flex items-end"
        style={{
          background: `linear-gradient(to top, ${typeInfo.primaryColor}f0 0%, ${typeInfo.primaryColor}99 30%, ${typeInfo.primaryColor}44 60%, transparent 100%)`
        }}
      >
        <div className="p-8 text-white w-full">
          <div className="flex items-center gap-3 mb-3">
            <span className="text-xs font-bold bg-white/25 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/30">
              {typeInfo.label}
            </span>
          </div>
          <h2 className="text-3xl font-bold drop-shadow-2xl mb-2">{title}</h2>
          <p className="text-sm text-white/90 drop-shadow-lg">{typeInfo.description}</p>
        </div>
      </div>
    </div>
  );
};
