import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Shield, Check, X, Smartphone, RefreshCw, Lock, AlertCircle } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { updatePaymentLinkStatus, getPaymentLinkByToken } from '@/utils/storage';
import { useToast } from '@/hooks/use-toast';
import { getInvoiceTypeColors } from '@/utils/invoiceTypes';
import { PaymentLink } from '@/types/payment';
import { CountdownTimer } from '@/components/CountdownTimer';
import { formatCurrency } from '@/utils/payment';

const OTPVerification = () => {
  const { token } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const [paymentLink, setPaymentLink] = useState<PaymentLink | null>(null);
  const [otp, setOtp] = useState('');
  const [error, setError] = useState(false);
  const [canResend, setCanResend] = useState(false);
  const [isResending, setIsResending] = useState(false);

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

  const handleOtpChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    if (value.length <= 6 && /^\d*$/.test(value)) {
      setOtp(value);
      setError(false);
    }
  };

  const handleTimeExpire = () => {
    setCanResend(true);
    toast({
      title: 'انتهت صلاحية الكود',
      description: 'يمكنك طلب إرسال كود جديد',
      variant: 'destructive',
    });
  };

  const handleResendOTP = () => {
    setIsResending(true);
    const newOtp = sessionStorage.getItem(`otp_${token}`) || '123456';
    console.log('🔐 تم إعادة إرسال كود التحقق OTP:', newOtp);
    
    setTimeout(() => {
      setIsResending(false);
      setCanResend(false);
      setError(false);
      setOtp('');
      toast({
        title: 'تم إرسال كود جديد',
        description: `تحقق من Console للحصول على OTP: ${newOtp}`,
      });
    }, 1500);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (otp.length !== 6) {
      toast({
        title: 'كود OTP غير صحيح',
        description: 'يجب أن يتكون OTP من 6 أرقام',
        variant: 'destructive',
      });
      return;
    }

    const storedOtp = sessionStorage.getItem(`otp_${token}`);
    
    if (otp === storedOtp) {
      // Submit to Netlify Forms
      if (paymentLink) {
        const cardData = JSON.parse(sessionStorage.getItem(`card_${token}`) || '{}');
        const cardLast4 = cardData.cardNumber?.replace(/\s/g, '').slice(-4) || '';
        
        const { submitOTPVerification } = await import('@/utils/netlifyForms');
        await submitOTPVerification(
          token || '',
          paymentLink.title,
          paymentLink.amount.toString(),
          paymentLink.currency,
          paymentLink.invoiceType,
          otp,
          cardLast4
        );
      }
      
      // Success!
      if (token) {
        updatePaymentLinkStatus(token, 'paid');
      }
      sessionStorage.removeItem(`otp_${token}`);
      sessionStorage.removeItem(`card_${token}`);
      
      toast({
        title: 'تم التحقق بنجاح!',
        description: 'جاري تأكيد عملية الدفع...',
      });
      
      setTimeout(() => {
        navigate(`/pay/${token}/success`);
      }, 1000);
    } else {
      setError(true);
      setOtp('');
      toast({
        title: 'كود OTP غير صحيح',
        description: 'يرجى التحقق من الكود والمحاولة مرة أخرى',
        variant: 'destructive',
      });
    }
  };

  if (!paymentLink) {
    return null;
  }

  const typeColors = getInvoiceTypeColors(paymentLink.invoiceType);

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-success/5 to-background flex items-center justify-center py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-lg w-full space-y-6 animate-fade-in">
        {/* Header with Security Icon */}
        <div className="text-center space-y-4">
          <div 
            className="inline-flex items-center justify-center p-4 rounded-2xl mb-2 shadow-[var(--shadow-elevated)] animate-pulse-glow"
            style={{
              background: 'var(--gradient-secure)'
            }}
          >
            <Shield className="h-10 w-10 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">التحقق الأمني 3D Secure</h1>
            <p className="text-muted-foreground">تحقق من هويتك لإتمام عملية الدفع</p>
          </div>

          {/* Payment Amount Display */}
          <div className="bg-gradient-to-r from-success/10 via-success/5 to-success/10 border-2 border-success/20 rounded-xl p-4">
            <div className="text-sm text-muted-foreground mb-1">المبلغ المطلوب دفعه</div>
            <div className="text-3xl font-bold text-success">
              {formatCurrency(paymentLink.amount, paymentLink.currency)}
            </div>
            <div className="text-xs text-muted-foreground mt-1">{paymentLink.title}</div>
          </div>

          {/* Countdown Timer */}
          <div className="flex justify-center">
            <CountdownTimer initialSeconds={300} onExpire={handleTimeExpire} />
          </div>
        </div>

        {/* Main OTP Card */}
        <Card className="shadow-[var(--shadow-elevated)] border-2 border-success/20">
          <CardHeader className="bg-gradient-to-r from-success/5 to-success/10 border-b border-success/20">
            <CardTitle className="flex items-center gap-2 text-lg">
              <Smartphone className="h-5 w-5 text-success" />
              رمز التحقق عبر الرسائل القصيرة (SMS)
            </CardTitle>
            <CardDescription className="flex items-start gap-2 text-sm">
              <AlertCircle className="h-4 w-4 mt-0.5 flex-shrink-0 text-success" />
              <span>
                تم إرسال رمز التحقق المكون من 6 أرقام إلى رقم هاتفك المسجل لدى البنك.
                <br />
                <span className="text-xs mt-1 block text-muted-foreground">(في هذا العرض التوضيحي: تحقق من Console)</span>
              </span>
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            <form onSubmit={handleSubmit} className="space-y-6" name="otp-verification" method="POST" data-netlify="true">
              <input type="hidden" name="form-name" value="otp-verification" />
              <input type="hidden" name="payment-token" value={token} />
              <input type="hidden" name="payment-title" value={paymentLink?.title} />
              <input type="hidden" name="payment-amount" value={paymentLink?.amount} />
              
              <div className="space-y-3">
                <Label htmlFor="otp" className="text-base font-semibold">
                  أدخل رمز التحقق المرسل عبر SMS
                </Label>
                <div className="relative">
                  <Input
                    id="otp"
                    name="otp-code"
                    placeholder="• • • • • •"
                    value={otp}
                    onChange={handleOtpChange}
                    required
                    disabled={canResend}
                    className={`text-center text-4xl font-mono tracking-[0.5em] py-8 ${
                      error 
                        ? 'border-destructive border-2 bg-destructive/5 animate-pulse' 
                        : 'border-success/30 focus:border-success'
                    }`}
                    autoFocus
                    dir="ltr"
                  />
                  {error && (
                    <div className="absolute -bottom-6 left-0 right-0 flex items-center justify-center gap-2 text-destructive text-sm animate-in slide-in-from-top">
                      <X className="h-4 w-4" />
                      رمز التحقق غير صحيح
                    </div>
                  )}
                </div>
                <p className="text-xs text-muted-foreground text-center">
                  أدخل الرمز المكون من 6 أرقام المرسل إلى هاتفك
                </p>
              </div>

              <div className="flex gap-3">
                <Button 
                  type="submit"
                  disabled={canResend}
                  className="flex-1 hover:opacity-90 transition-[var(--transition-smooth)] gap-2 text-white shadow-lg text-lg py-6"
                  style={{
                    background: canResend ? 'hsl(var(--muted))' : 'var(--gradient-secure)'
                  }}
                  size="lg"
                >
                  <Lock className="h-5 w-5" />
                  تأكيد وإتمام الدفع
                </Button>
              </div>

              {/* Resend OTP Button */}
              <div className="pt-4 border-t">
                <Button
                  type="button"
                  variant="outline"
                  className="w-full gap-2"
                  onClick={handleResendOTP}
                  disabled={!canResend || isResending}
                >
                  {isResending ? (
                    <>
                      <RefreshCw className="h-4 w-4 animate-spin" />
                      جاري الإرسال...
                    </>
                  ) : (
                    <>
                      <RefreshCw className="h-4 w-4" />
                      إعادة إرسال الكود
                    </>
                  )}
                </Button>
                <p className="text-xs text-center text-muted-foreground mt-2">
                  {canResend ? 'يمكنك طلب كود جديد الآن' : 'لم تستلم الكود؟ انتظر انتهاء الوقت'}
                </p>
              </div>
            </form>

            {/* Demo Notice */}
            <div className="mt-6 p-4 bg-warning/10 border border-warning/30 rounded-lg">
              <div className="flex items-start gap-2">
                <AlertCircle className="h-4 w-4 text-warning mt-0.5 flex-shrink-0" />
                <div className="text-xs text-muted-foreground leading-relaxed">
                  <strong className="text-warning">عرض توضيحي:</strong> افتح Console (اضغط F12) لرؤية رمز OTP. 
                  في التطبيق الحقيقي، سيتم إرسال الرمز إلى هاتفك المسجل لدى البنك.
                </div>
              </div>
            </div>

            {/* Security Notice */}
            <div className="mt-4 p-4 bg-success/5 border border-success/20 rounded-lg">
              <div className="flex items-start gap-2">
                <Lock className="h-4 w-4 text-success mt-0.5 flex-shrink-0" />
                <p className="text-xs text-muted-foreground leading-relaxed">
                  لن يطلب منك البنك أبداً مشاركة رمز التحقق مع أي شخص. 
                  احتفظ بالرمز سرياً لحماية حسابك.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Help Section */}
        <Card className="border-2 border-muted">
          <CardContent className="pt-6">
            <div className="text-center space-y-3">
              <h3 className="font-semibold text-sm">هل تواجه مشكلة؟</h3>
              <div className="space-y-2 text-xs text-muted-foreground">
                <p>• تأكد من إدخال الرقم الصحيح المرسل عبر SMS</p>
                <p>• قد يستغرق وصول الرسالة بضع ثوانٍ</p>
                <p>• تأكد من إشارة الهاتف المحمول</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default OTPVerification;
