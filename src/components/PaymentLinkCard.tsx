import { Copy, Check, ExternalLink, CheckCircle2 } from 'lucide-react';
import { useState } from 'react';
import { PaymentLink } from '@/types/payment';
import { formatCurrency } from '@/utils/payment';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { INVOICE_TYPES } from '@/utils/invoiceTypes';

interface PaymentLinkCardProps {
  link: PaymentLink;
}

export const PaymentLinkCard = ({ link }: PaymentLinkCardProps) => {
  const [copied, setCopied] = useState(false);
  const paymentUrl = `${window.location.origin}/pay/${link.token}`;
  const typeInfo = INVOICE_TYPES[link.invoiceType];

  const handleCopy = () => {
    navigator.clipboard.writeText(paymentUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Card className="shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-lg)] transition-[var(--transition-smooth)] overflow-hidden">
      <div 
        className="h-2 w-full"
        style={{
          background: `linear-gradient(90deg, ${typeInfo.primaryColor}, ${typeInfo.accentColor})`
        }}
      />
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <span 
                className="text-xs font-semibold px-2 py-1 rounded-full"
                style={{
                  backgroundColor: `${typeInfo.primaryColor}22`,
                  color: typeInfo.primaryColor
                }}
              >
                {typeInfo.label}
              </span>
              <Badge variant={link.status === 'paid' ? 'default' : 'secondary'}>
                {link.status === 'paid' ? '✓ مدفوع' : 'معلق'}
              </Badge>
            </div>
            <h3 className="font-semibold text-lg text-card-foreground mb-1">{link.title}</h3>
            <p className="text-sm text-muted-foreground line-clamp-2">{link.description}</p>
          </div>
        </div>
        
        <div className="flex items-center justify-between">
          <p 
            className="text-2xl font-bold"
            style={{ color: typeInfo.primaryColor }}
          >
            {formatCurrency(link.amount, link.currency)}
          </p>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleCopy}
              className="gap-2"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4" />
                  تم النسخ
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  نسخ الرابط
                </>
              )}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              asChild
            >
              <a href={paymentUrl} target="_blank" rel="noopener noreferrer" className="hover:bg-accent">
                <ExternalLink className="h-4 w-4" />
              </a>
            </Button>
          </div>
        </div>
        
        <div className="mt-4 pt-4 border-t border-border flex items-center justify-between">
          <p className="text-xs text-muted-foreground">
            تاريخ الإصدار: {new Date(link.createdAt).toLocaleDateString('ar-AE', {
              year: 'numeric',
              month: 'short',
              day: 'numeric'
            })}
          </p>
          {link.status === 'paid' && (
            <span className="text-xs text-success flex items-center gap-1">
              <CheckCircle2 className="h-3 w-3" />
              تم السداد
            </span>
          )}
        </div>
      </CardContent>
    </Card>
  );
};
