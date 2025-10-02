import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FileText, ArrowLeft, Lock, ShieldCheck, Calendar, CreditCard } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { getPaymentLinkByToken } from '@/utils/storage';
import { formatCurrency } from '@/utils/payment';
import { PaymentLink } from '@/types/payment';
import { InvoiceBanner } from '@/components/InvoiceBanner';
import { getInvoiceTypeColors, INVOICE_TYPES } from '@/utils/invoiceTypes';
import { SecurityBadge } from '@/components/SecurityBadge';
import { updateMetaTags } from '@/utils/seo';

const PaymentInvoice = () => {
  const { token } = useParams();
  const navigate = useNavigate();
  const [paymentLink, setPaymentLink] = useState<PaymentLink | null>(null);

  useEffect(() => {
    if (token) {
      const link = getPaymentLinkByToken(token);
      if (!link) {
        navigate('/');
        return;
      }
      if (link.status === 'paid') {
        navigate(`/pay/${token}/success`);
        return;
      }
      setPaymentLink(link);
      
      // Update meta tags for SEO and social sharing
      const typeInfo = INVOICE_TYPES[link.invoiceType];
      updateMetaTags(
        link.invoiceType,
        `${link.title} - ${typeInfo.label}`,
        link.description
      );
    }
  }, [token, navigate]);

  if (!paymentLink) {
    return null;
  }

  const typeColors = getInvoiceTypeColors(paymentLink.invoiceType);

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-primary/5 to-background flex items-center justify-center py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl w-full space-y-6 animate-fade-in">
        {/* Header */}
        <div className="text-center space-y-4">
          <div 
            className="inline-flex items-center justify-center p-4 rounded-2xl mb-2 shadow-[var(--shadow-elevated)] animate-pulse-glow"
            style={{
              background: `linear-gradient(135deg, ${typeColors.primaryColor}, ${typeColors.accentColor})`
            }}
          >
            <FileText className="h-10 w-10 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">فاتورة الدفع</h1>
            <p className="text-muted-foreground">راجع تفاصيل الفاتورة قبل إتمام الدفع</p>
          </div>
        </div>

        {/* Invoice Card */}
        <Card className="shadow-[var(--shadow-elevated)] overflow-hidden border-2">
          <InvoiceBanner invoiceType={paymentLink.invoiceType} title={paymentLink.title} />
          
          <CardContent className="pt-6 space-y-6">
            {/* Description */}
            <div className="bg-muted/30 rounded-lg p-4">
              <p className="text-sm text-muted-foreground leading-relaxed">{paymentLink.description}</p>
            </div>

            {/* Amount Display */}
            <div 
              className="rounded-2xl p-8 text-center border-2"
              style={{
                background: `linear-gradient(135deg, ${typeColors.primaryColor}08, ${typeColors.accentColor}08)`,
                borderColor: `${typeColors.primaryColor}30`
              }}
            >
              <p className="text-sm font-medium text-muted-foreground mb-3">المبلغ المطلوب</p>
              <p 
                className="text-6xl font-bold mb-2"
                style={{ color: typeColors.primaryColor }}
              >
                {formatCurrency(paymentLink.amount, paymentLink.currency)}
              </p>
              <p className="text-xs text-muted-foreground mt-2">شامل جميع الضرائب والرسوم</p>
            </div>

            {/* Invoice Details */}
            <div className="bg-muted/30 rounded-xl p-6 space-y-4">
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                <FileText className="h-5 w-5 text-primary" />
                تفاصيل الفاتورة
              </h3>
              
              <div className="space-y-3">
                <div className="flex justify-between items-center py-3 border-b border-border/50">
                  <span className="text-sm text-muted-foreground">رقم الفاتورة</span>
                  <span className="font-mono text-foreground font-medium text-lg">#{paymentLink.id}</span>
                </div>
                
                <div className="flex justify-between items-center py-3 border-b border-border/50">
                  <span className="text-sm text-muted-foreground flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    تاريخ الإصدار
                  </span>
                  <span className="text-foreground">
                    {new Date(paymentLink.createdAt).toLocaleDateString('ar-AE', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </span>
                </div>
                
                <div className="flex justify-between items-center py-3">
                  <span className="text-sm text-muted-foreground">نوع الخدمة</span>
                  <span 
                    className="font-medium px-3 py-1.5 rounded-lg text-sm"
                    style={{
                      backgroundColor: `${typeColors.primaryColor}20`,
                      color: typeColors.primaryColor
                    }}
                  >
                    {INVOICE_TYPES[paymentLink.invoiceType].label}
                  </span>
                </div>
              </div>
            </div>

            {/* Payment Button */}
            <div className="space-y-3">
              <Button 
                className="w-full hover:opacity-90 transition-[var(--transition-smooth)] gap-2 text-white shadow-lg text-lg py-7"
                style={{
                  background: `linear-gradient(135deg, ${typeColors.primaryColor}, ${typeColors.accentColor})`
                }}
                size="lg"
                onClick={() => navigate(`/pay/${token}/card`)}
              >
                <CreditCard className="h-5 w-5" />
                المتابعة للدفع الآمن
                <ArrowLeft className="h-5 w-5 mr-auto" />
              </Button>
              
              <p className="text-xs text-center text-muted-foreground">
                بالضغط على "المتابعة للدفع" أنت توافق على الشروط والأحكام
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Security Notice */}
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-muted/50 border rounded-lg p-3 text-center">
            <Lock className="h-5 w-5 text-success mx-auto mb-2" />
            <p className="text-xs text-muted-foreground font-medium">SSL 256-bit</p>
          </div>
          <div className="bg-muted/50 border rounded-lg p-3 text-center">
            <ShieldCheck className="h-5 w-5 text-success mx-auto mb-2" />
            <p className="text-xs text-muted-foreground font-medium">PCI DSS</p>
          </div>
          <div className="bg-muted/50 border rounded-lg p-3 text-center">
            <CreditCard className="h-5 w-5 text-success mx-auto mb-2" />
            <p className="text-xs text-muted-foreground font-medium">3D Secure</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentInvoice;
