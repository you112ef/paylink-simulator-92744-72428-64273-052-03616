import { Shield, Lock, CheckCircle } from 'lucide-react';

export const SecurityBadge = () => {
  return (
    <div className="w-full">
      {/* Security Header */}
      <div className="bg-gradient-to-r from-success to-success/80 text-white p-3 rounded-t-lg">
        <div className="flex items-center justify-center gap-2">
          <Shield className="h-5 w-5" />
          <span className="font-bold text-sm">معاملة آمنة ومشفرة</span>
        </div>
      </div>
      
      {/* Security Features */}
      <div className="bg-success/5 border-x-2 border-b-2 border-success/20 p-4 rounded-b-lg">
        <div className="grid grid-cols-3 gap-3 text-center">
          <div className="flex flex-col items-center gap-1">
            <Lock className="h-5 w-5 text-success" />
            <span className="text-xs text-muted-foreground">تشفير SSL</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <Shield className="h-5 w-5 text-success" />
            <span className="text-xs text-muted-foreground">3D Secure</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <CheckCircle className="h-5 w-5 text-success" />
            <span className="text-xs text-muted-foreground">PCI DSS</span>
          </div>
        </div>
        
        <div className="mt-3 pt-3 border-t border-success/20">
          <p className="text-xs text-center text-muted-foreground leading-relaxed">
            معلوماتك محمية بأعلى معايير الأمان العالمية. نحن لا نحتفظ ببيانات بطاقتك الائتمانية.
          </p>
        </div>
      </div>
    </div>
  );
};
