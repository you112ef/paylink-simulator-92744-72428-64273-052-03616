import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { CheckCircle2, Home, Download, Share2, Mail, Calendar, CreditCard } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { getPaymentLinkByToken } from '@/utils/storage';
import { formatCurrency } from '@/utils/payment';
import { PaymentLink } from '@/types/payment';
import { getInvoiceTypeColors } from '@/utils/invoiceTypes';

const PaymentSuccess = () => {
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
      setPaymentLink(link);
    }
  }, [token, navigate]);

  if (!paymentLink) {
    return null;
  }

  const typeColors = getInvoiceTypeColors(paymentLink.invoiceType);

  return (
    <div className="min-h-screen bg-gradient-to-br from-success/5 via-background to-success/10 flex items-center justify-center py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl w-full space-y-6 animate-fade-in">
        {/* Success Animation */}
        <div className="text-center">
          <div 
            className="inline-flex items-center justify-center p-4 rounded-full mb-4 shadow-[var(--shadow-elevated)] animate-pulse-glow"
            style={{
              background: 'var(--gradient-secure)'
            }}
          >
            <CheckCircle2 className="h-20 w-20 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-foreground mb-2">تم الدفع بنجاح! ✓</h1>
          <p className="text-lg text-muted-foreground">تم استلام وتأكيد دفعتك بنجاح</p>
        </div>

        {/* Payment Details Card */}
        <Card className="shadow-[var(--shadow-elevated)] border-2 border-success/20">
          <CardContent className="pt-8 pb-6">
            {/* Amount Display */}
            <div 
              className="rounded-2xl p-8 mb-6 text-center border-2"
              style={{
                background: `linear-gradient(135deg, ${typeColors.primaryColor}08, ${typeColors.accentColor}08)`,
                borderColor: `${typeColors.primaryColor}30`
              }}
            >
              <p className="text-sm font-medium text-muted-foreground mb-3">المبلغ المدفوع</p>
              <p 
                className="text-5xl font-bold mb-2"
                style={{ color: typeColors.primaryColor }}
              >
                {formatCurrency(paymentLink.amount, paymentLink.currency)}
              </p>
              <div className="inline-flex items-center gap-2 bg-success/10 text-success px-4 py-2 rounded-full mt-2">
                <CheckCircle2 className="h-4 w-4" />
                <span className="text-sm font-semibold">دفع مؤكد</span>
              </div>
            </div>

            {/* Transaction Details */}
            <div className="space-y-3 bg-muted/30 rounded-xl p-6">
              <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                <CreditCard className="h-5 w-5 text-primary" />
                تفاصيل المعاملة
              </h3>
              
              <div className="space-y-3">
                <div className="flex justify-between items-start py-3 border-b border-border/50">
                  <span className="text-sm text-muted-foreground">اسم الفاتورة</span>
                  <span className="font-semibold text-foreground text-right max-w-[60%]">{paymentLink.title}</span>
                </div>
                
                <div className="flex justify-between items-center py-3 border-b border-border/50">
                  <span className="text-sm text-muted-foreground">رقم المعاملة</span>
                  <span className="font-mono text-foreground font-medium">#{paymentLink.id}</span>
                </div>
                
                <div className="flex justify-between items-center py-3 border-b border-border/50">
                  <span className="text-sm text-muted-foreground flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    التاريخ والوقت
                  </span>
                  <span className="text-foreground text-sm">
                    {new Date(paymentLink.createdAt).toLocaleString('ar-AE', {
                      dateStyle: 'medium',
                      timeStyle: 'short'
                    })}
                  </span>
                </div>
                
                <div className="flex justify-between items-center py-3 border-b border-border/50">
                  <span className="text-sm text-muted-foreground">طريقة الدفع</span>
                  <span className="text-foreground text-sm font-medium">بطاقة ائتمان</span>
                </div>
                
                <div className="flex justify-between items-center py-3">
                  <span className="text-sm text-muted-foreground">حالة الدفع</span>
                  <span className="text-success font-semibold flex items-center gap-2 px-3 py-1.5 bg-success/10 rounded-full text-sm">
                    <CheckCircle2 className="h-4 w-4" />
                    مكتملة ومؤكدة
                  </span>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="grid grid-cols-2 gap-3 mt-6">
              <Button 
                variant="outline"
                className="gap-2 border-2"
                onClick={() => window.print()}
              >
                <Download className="h-4 w-4" />
                تحميل الإيصال
              </Button>
              <Button 
                variant="outline"
                className="gap-2 border-2"
                onClick={() => {
                  if (navigator.share) {
                    navigator.share({
                      title: 'إيصال الدفع',
                      text: `تم دفع ${formatCurrency(paymentLink.amount, paymentLink.currency)} بنجاح`
                    });
                  }
                }}
              >
                <Share2 className="h-4 w-4" />
                مشاركة
              </Button>
            </div>

            <Button 
              className="w-full mt-4 hover:opacity-90 transition-[var(--transition-smooth)] gap-2 text-white shadow-lg text-lg py-6"
              style={{
                background: `linear-gradient(135deg, ${typeColors.primaryColor}, ${typeColors.accentColor})`
              }}
              size="lg"
              onClick={() => navigate('/')}
            >
              <Home className="h-5 w-5" />
              العودة للصفحة الرئيسية
            </Button>
          </CardContent>
        </Card>

        {/* Email Confirmation Notice */}
        <Card className="border-2 border-success/20 bg-success/5">
          <CardContent className="py-6">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-success/10 rounded-full">
                <Mail className="h-6 w-6 text-success" />
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-foreground mb-1">تم إرسال الإيصال</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  تم إرسال إيصال تفصيلي بجميع معلومات المعاملة إلى بريدك الإلكتروني المسجل. 
                  يمكنك استخدامه كدليل على الدفع.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Security Notice */}
        <div className="bg-muted/50 border rounded-lg p-4 text-center">
          <p className="text-xs text-muted-foreground leading-relaxed">
            شكراً لاستخدامك خدمة الدفع الآمن. جميع المعاملات محمية ببروتوكولات الأمان العالمية.
            <br />
            في حال وجود أي استفسار، يرجى التواصل مع الدعم الفني.
          </p>
        </div>
      </div>
    </div>
  );
};

export default PaymentSuccess;
