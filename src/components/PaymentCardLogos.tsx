import { CreditCard } from 'lucide-react';

export const PaymentCardLogos = () => {
  return (
    <div className="flex items-center justify-center gap-3 py-4 px-6 bg-muted/30 rounded-lg border">
      <span className="text-xs text-muted-foreground">نقبل الدفع بواسطة:</span>
      <div className="flex items-center gap-2">
        {/* Visa */}
        <div className="h-8 w-12 rounded bg-white shadow-sm border flex items-center justify-center">
          <span className="text-[10px] font-bold text-blue-600">VISA</span>
        </div>
        
        {/* Mastercard */}
        <div className="h-8 w-12 rounded bg-white shadow-sm border flex items-center justify-center">
          <div className="flex gap-0.5">
            <div className="h-4 w-4 rounded-full bg-red-500 opacity-90" />
            <div className="h-4 w-4 rounded-full bg-orange-500 opacity-90 -ml-2" />
          </div>
        </div>
        
        {/* Amex */}
        <div className="h-8 w-12 rounded bg-white shadow-sm border flex items-center justify-center">
          <span className="text-[9px] font-bold text-blue-700">AMEX</span>
        </div>
        
        {/* Generic Card */}
        <div className="h-8 w-12 rounded bg-white shadow-sm border flex items-center justify-center">
          <CreditCard className="h-4 w-4 text-muted-foreground" />
        </div>
      </div>
    </div>
  );
};
