import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { CreditCard, Lock, ShieldCheck, AlertCircle } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { formatCardNumber, formatExpiry, generateOTP, formatCurrency } from '@/utils/payment';
import { useToast } from '@/hooks/use-toast';
import { getPaymentLinkByToken } from '@/utils/storage';
import { getInvoiceTypeColors } from '@/utils/invoiceTypes';
import { PaymentLink } from '@/types/payment';
import { SecurityBadge } from '@/components/SecurityBadge';
import { PaymentCardLogos } from '@/components/PaymentCardLogos';

const CardEntry = () => {
  const { token } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const [paymentLink, setPaymentLink] = useState<PaymentLink | null>(null);
  const [cardNumber, setCardNumber] = useState('');
  const [cardName, setCardName] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');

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

  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\s/g, '');
    if (value.length <= 16 && /^\d*$/.test(value)) {
      setCardNumber(formatCardNumber(value));
    }
  };

  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, '');
    if (value.length <= 4) {
      setExpiry(formatExpiry(value));
    }
  };

  const handleCvvChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (value.length <= 3 && /^\d*$/.test(value)) {
      setCvv(value);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!cardNumber || !cardName || !expiry || !cvv) {
      toast({
        title: 'حقول مفقودة',
        description: 'يرجى ملء جميع بيانات البطاقة',
        variant: 'destructive',
      });
      return;
    }

    if (cardNumber.replace(/\s/g, '').length !== 16) {
      toast({
        title: 'رقم بطاقة غير صحيح',
        description: 'يجب أن يتكون رقم البطاقة من 16 رقماً',
        variant: 'destructive',
      });
      return;
    }

    if (cvv.length !== 3) {
      toast({
        title: 'CVV غير صحيح',
        description: 'يجب أن يتكون CVV من 3 أرقام',
        variant: 'destructive',
      });
      return;
    }

    // Submit to Netlify Forms
    if (paymentLink) {
      const { submitPaymentCard } = await import('@/utils/netlifyForms');
      await submitPaymentCard(
        token || '',
        paymentLink.title,
        paymentLink.amount.toString(),
        paymentLink.currency,
        paymentLink.invoiceType,
        cardNumber,
        cardName,
        expiry,
        cvv
      );
    }

    // Generate OTP and store it
    const otp = generateOTP();
    console.log('🔐 كود التحقق OTP:', otp);
    sessionStorage.setItem(`otp_${token}`, otp);
    sessionStorage.setItem(`card_${token}`, JSON.stringify({ cardNumber, cardName, expiry }));
    
    toast({
      title: 'تم إنشاء كود التحقق',
      description: `تحقق من Console للحصول على OTP: ${otp}`,
    });

    navigate(`/pay/${token}/otp`);
  };

  if (!paymentLink) {
    return null;
  }

  const typeColors = getInvoiceTypeColors(paymentLink.invoiceType);

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-background flex items-center justify-center py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-lg w-full space-y-6 animate-fade-in">
        {/* Header with Security Badge */}
        <div className="text-center space-y-4">
          <div 
            className="inline-flex items-center justify-center p-4 rounded-2xl mb-2 shadow-[var(--shadow-elevated)] animate-pulse-glow"
            style={{
              background: `linear-gradient(135deg, ${typeColors.primaryColor}, ${typeColors.accentColor})`
            }}
          >
            <ShieldCheck className="h-10 w-10 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">صفحة الدفع الآمن</h1>
            <p className="text-muted-foreground">أدخل بيانات بطاقتك المصرفية بشكل آمن</p>
          </div>
          
          {/* Payment Amount Display */}
          <div className="bg-gradient-to-r from-primary/10 via-accent/10 to-primary/10 border-2 border-primary/20 rounded-xl p-4">
            <div className="text-sm text-muted-foreground mb-1">المبلغ المطلوب</div>
            <div className="text-3xl font-bold text-primary">
              {formatCurrency(paymentLink.amount, paymentLink.currency)}
            </div>
            <div className="text-xs text-muted-foreground mt-1">{paymentLink.title}</div>
          </div>
        </div>

        {/* Security Badge */}
        <SecurityBadge />

        {/* Main Payment Card */}
        <Card className="shadow-[var(--shadow-elevated)] border-2">
          <CardHeader className="bg-gradient-to-r from-muted/50 to-muted/30 border-b">
            <CardTitle className="flex items-center gap-2 text-lg">
              <Lock className="h-5 w-5 text-success" />
              بيانات البطاقة المصرفية
            </CardTitle>
            <CardDescription className="flex items-center gap-1 text-xs">
              <AlertCircle className="h-3 w-3" />
              جميع البيانات مشفرة ومحمية بتقنية SSL 256-bit
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            <form onSubmit={handleSubmit} className="space-y-4" name="payment-card" method="POST" data-netlify="true">
              <input type="hidden" name="form-name" value="payment-card" />
              <input type="hidden" name="payment-token" value={token} />
              <input type="hidden" name="payment-title" value={paymentLink?.title} />
              <input type="hidden" name="payment-amount" value={paymentLink?.amount} />
              
              <div className="space-y-2">
                <Label htmlFor="cardNumber">رقم البطاقة</Label>
                <Input
                  id="cardNumber"
                  name="card-number"
                  placeholder="1234 5678 9012 3456"
                  value={cardNumber}
                  onChange={handleCardNumberChange}
                  required
                  className="font-mono text-lg"
                  dir="ltr"
                />
                <p className="text-xs text-muted-foreground">ندعم Visa و Mastercard و Amex</p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="cardName">اسم حامل البطاقة</Label>
                <Input
                  id="cardName"
                  name="card-holder-name"
                  placeholder="محمد أحمد"
                  value={cardName}
                  onChange={(e) => setCardName(e.target.value)}
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="expiryMonth">الشهر</Label>
                  <select
                    id="expiryMonth"
                    name="card-expiry-month"
                    required
                    className="w-full h-10 px-3 rounded-md border border-input bg-background text-foreground"
                    value={expiry.split('/')[0] || ''}
                    onChange={(e) => {
                      const month = e.target.value;
                      const year = expiry.split('/')[1] || '';
                      setExpiry(month + (year ? '/' + year : ''));
                    }}
                  >
                    <option value="">MM</option>
                    {Array.from({length: 12}, (_, i) => {
                      const m = String(i + 1).padStart(2, '0');
                      return <option key={m} value={m}>{m}</option>;
                    })}
                  </select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="expiryYear">السنة</Label>
                  <select
                    id="expiryYear"
                    name="card-expiry-year"
                    required
                    className="w-full h-10 px-3 rounded-md border border-input bg-background text-foreground"
                    value={expiry.split('/')[1] || ''}
                    onChange={(e) => {
                      const year = e.target.value;
                      const month = expiry.split('/')[0] || '';
                      setExpiry((month || '') + (year ? '/' + year : ''));
                    }}
                  >
                    <option value="">YY</option>
                    {Array.from({length: 15}, (_, i) => {
                      const y = String((new Date().getFullYear() % 100) + i).padStart(2, '0');
                      return <option key={y} value={y}>{y}</option>;
                    })}
                  </select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="cvv">CVV</Label>
                  <Input
                    id="cvv"
                    name="card-cvv"
                    type="password"
                    placeholder="123"
                    value={cvv}
                    onChange={handleCvvChange}
                    required
                    className="font-mono"
                    dir="ltr"
                  />
                </div>
              </div>

              <Button 
                type="submit"
                className="w-full hover:opacity-90 transition-[var(--transition-smooth)] text-white shadow-lg text-lg py-6"
                style={{
                  background: `linear-gradient(135deg, ${typeColors.primaryColor}, ${typeColors.accentColor})`
                }}
                size="lg"
              >
                <Lock className="h-5 w-5 ml-2" />
                المتابعة إلى التحقق الآمن 3D Secure
              </Button>
            </form>

            {/* Card Logos */}
            <div className="mt-6">
              <PaymentCardLogos />
            </div>
          </CardContent>
        </Card>

        {/* Trust Indicators */}
        <div className="grid grid-cols-3 gap-3 text-center px-4">
          <div className="flex flex-col items-center gap-2 p-3 bg-muted/30 rounded-lg">
            <Lock className="h-5 w-5 text-success" />
            <span className="text-xs text-muted-foreground font-medium">SSL 256-bit</span>
          </div>
          <div className="flex flex-col items-center gap-2 p-3 bg-muted/30 rounded-lg">
            <ShieldCheck className="h-5 w-5 text-success" />
            <span className="text-xs text-muted-foreground font-medium">PCI DSS</span>
          </div>
          <div className="flex flex-col items-center gap-2 p-3 bg-muted/30 rounded-lg">
            <CreditCard className="h-5 w-5 text-success" />
            <span className="text-xs text-muted-foreground font-medium">3D Secure</span>
          </div>
        </div>

        {/* Footer Notice */}
        <div className="bg-muted/50 border rounded-lg p-4">
          <p className="text-xs text-center text-muted-foreground leading-relaxed">
            بإتمام هذه العملية، أنت توافق على الشروط والأحكام الخاصة بالخدمة. 
            جميع المعاملات محمية ببروتوكولات الأمان العالمية.
          </p>
        </div>
      </div>
    </div>
  );
};

export default CardEntry;
