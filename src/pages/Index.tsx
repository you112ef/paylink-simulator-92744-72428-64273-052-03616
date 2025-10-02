import { useState } from 'react';
import { Link2, Plus } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { PaymentLinkCard } from '@/components/PaymentLinkCard';
import { getPaymentLinks, savePaymentLink } from '@/utils/storage';
import { generateToken } from '@/utils/payment';
import { CURRENCIES, getDefaultCurrency, setDefaultCurrency, CurrencyType } from '@/utils/currency';
import { useToast } from '@/hooks/use-toast';
import { INVOICE_TYPES } from '@/utils/invoiceTypes';
import { InvoiceType } from '@/types/payment';
import { ChaletSelector } from '@/components/ChaletSelector';
import { Chalet } from '@/data/chalets';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const Index = () => {
  const { toast } = useToast();
  const [links, setLinks] = useState(getPaymentLinks());
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [currency, setCurrency] = useState<CurrencyType>(getDefaultCurrency());
  const [description, setDescription] = useState('');
  const [invoiceType, setInvoiceType] = useState<InvoiceType>('chalet');
  const [selectedChalet, setSelectedChalet] = useState<Chalet | null>(null);
  const [checkInDate, setCheckInDate] = useState('');
  const [checkOutDate, setCheckOutDate] = useState('');
  const [nights, setNights] = useState(1);
  const [customPrice, setCustomPrice] = useState<number | undefined>(undefined);

  const handleChaletSelect = (chalet: Chalet, price?: number) => {
    setSelectedChalet(chalet);
    setTitle(`حجز ${chalet.name}`);
    setDescription(chalet.description);
    const priceToUse = price || customPrice || chalet.pricePerNight;
    setCustomPrice(priceToUse);
    // Set currency based on country
    const countryCurrency: Record<string, CurrencyType> = {
      'uae': 'AED',
      'kuwait': 'KWD',
      'bahrain': 'BHD',
      'oman': 'OMR'
    };
    setCurrency(countryCurrency[chalet.country] || 'KWD');
    setAmount((priceToUse * nights).toString());
  };

  const calculateTotalAmount = () => {
    if (!selectedChalet || !nights) return 0;
    const pricePerNight = customPrice || selectedChalet.pricePerNight;
    return pricePerNight * nights;
  };

  const handleNightsChange = (value: string) => {
    const nightsNum = parseInt(value) || 1;
    setNights(nightsNum);
    if (selectedChalet) {
      const pricePerNight = customPrice || selectedChalet.pricePerNight;
      setAmount((pricePerNight * nightsNum).toString());
    }
  };

  const handlePriceChange = (newPrice: number) => {
    setCustomPrice(newPrice);
    setAmount((newPrice * nights).toString());
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (invoiceType === 'chalet' && !selectedChalet) {
      toast({
        title: 'لم تختر شاليه',
        description: 'يرجى اختيار شاليه من القائمة',
        variant: 'destructive',
      });
      return;
    }
    
    if (!title || !amount || !description || !invoiceType) {
      toast({
        title: 'حقول مفقودة',
        description: 'يرجى ملء جميع الحقول المطلوبة',
        variant: 'destructive',
      });
      return;
    }

    const newLink = {
      id: Date.now().toString(),
      token: generateToken(),
      title,
      amount: parseFloat(amount),
      currency,
      description,
      status: 'pending' as const,
      createdAt: new Date().toISOString(),
      invoiceType,
      ...(invoiceType === 'chalet' && selectedChalet && {
        chaletId: selectedChalet.id,
        checkInDate,
        checkOutDate,
        nights,
      }),
    };

    savePaymentLink(newLink);
    setLinks(getPaymentLinks());
    setDefaultCurrency(currency);
    
    setTitle('');
    setAmount('');
    setDescription('');
    setSelectedChalet(null);
    setCheckInDate('');
    setCheckOutDate('');
    setNights(1);
    
    toast({
      title: 'تم إنشاء الفاتورة!',
      description: 'الفاتورة جاهزة للمشاركة مع العملاء',
    });
  };

  return (
    <div className="min-h-screen bg-background py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center p-3 bg-gradient-to-r from-primary via-primary-glow to-accent rounded-2xl mb-4 shadow-[var(--shadow-lg)] animate-pulse-glow">
            <Link2 className="h-8 w-8 text-primary-foreground" />
          </div>
          <h1 className="text-4xl font-bold text-foreground mb-2 bg-gradient-to-r from-primary via-primary-glow to-accent bg-clip-text text-transparent">
            نظام الفواتير الإلكتروني
          </h1>
          <p className="text-lg text-muted-foreground">أنشئ وأدر فواتير الدفع بسهولة وأمان - دعم تمارا، أرامكس، زاجل وحجز الشاليهات</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Create Link Form */}
          <Card className="shadow-[var(--shadow-lg)] h-fit">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Plus className="h-5 w-5 text-primary" />
                إنشاء فاتورة جديدة
              </CardTitle>
              <CardDescription>قم بإنشاء فاتورة دفع إلكترونية</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <Tabs value={invoiceType} onValueChange={(value) => setInvoiceType(value as InvoiceType)}>
                  <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="chalet">شاليه</TabsTrigger>
                    <TabsTrigger value="aramex">شحن</TabsTrigger>
                    <TabsTrigger value="tamara">تمارا</TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="chalet" className="space-y-4 mt-4">
                    {selectedChalet ? (
                      <div className="space-y-4">
                        <div className="relative rounded-lg overflow-hidden border">
                          <img 
                            src={selectedChalet.image} 
                            alt={selectedChalet.name}
                            className="w-full h-32 object-cover"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-3">
                            <div className="text-white">
                              <h4 className="font-bold">{selectedChalet.name}</h4>
                              <p className="text-xs">{selectedChalet.location}</p>
                            </div>
                          </div>
                          <Button
                            type="button"
                            variant="secondary"
                            size="sm"
                            className="absolute top-2 left-2"
                            onClick={() => setSelectedChalet(null)}
                          >
                            تغيير
                          </Button>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="checkIn">تاريخ الدخول</Label>
                            <Input
                              id="checkIn"
                              type="date"
                              value={checkInDate}
                              onChange={(e) => setCheckInDate(e.target.value)}
                              required
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="checkOut">تاريخ الخروج</Label>
                            <Input
                              id="checkOut"
                              type="date"
                              value={checkOutDate}
                              onChange={(e) => setCheckOutDate(e.target.value)}
                              required
                            />
                          </div>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="nights">عدد الليالي</Label>
                          <Input
                            id="nights"
                            type="number"
                            min="1"
                            value={nights}
                            onChange={(e) => handleNightsChange(e.target.value)}
                            required
                          />
                        </div>

                        <div className="bg-muted p-4 rounded-lg">
                          <div className="flex justify-between items-center mb-2">
                            <span className="text-sm">السعر لليلة:</span>
                            <span className="font-medium">{customPrice || selectedChalet.pricePerNight} {CURRENCIES[currency].symbol}</span>
                          </div>
                          <div className="flex justify-between items-center mb-2">
                            <span className="text-sm">عدد الليالي:</span>
                            <span className="font-medium">{nights}</span>
                          </div>
                          <div className="border-t pt-2 mt-2">
                            <div className="flex justify-between items-center">
                              <span className="font-bold">المجموع:</span>
                              <span className="text-xl font-bold text-primary">
                                {calculateTotalAmount()} {CURRENCIES[currency].symbol}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <ChaletSelector 
                        selectedChaletId={selectedChalet?.id}
                        onSelectChalet={handleChaletSelect}
                        customPrice={customPrice}
                        onPriceChange={handlePriceChange}
                      />
                    )}
                  </TabsContent>
                  
                  <TabsContent value="aramex" className="space-y-4 mt-4">
                    <div className="space-y-2">
                      <Label htmlFor="serviceType">نوع الخدمة</Label>
                      <Select value={invoiceType} onValueChange={(value) => setInvoiceType(value as InvoiceType)}>
                        <SelectTrigger id="serviceType">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {Object.entries(INVOICE_TYPES)
                            .filter(([type]) => !['chalet', 'tamara'].includes(type))
                            .map(([type, info]) => (
                              <SelectItem key={type} value={type}>
                                {info.label}
                              </SelectItem>
                            ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="title">عنوان الفاتورة</Label>
                      <Input
                        id="title"
                        placeholder="مثال: شحن طرد من الرياض إلى جدة"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="amount">المبلغ</Label>
                        <Input
                          id="amount"
                          type="number"
                          step="0.001"
                          placeholder="0.000"
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="currency">العملة</Label>
                        <Select value={currency} onValueChange={(value) => setCurrency(value as CurrencyType)}>
                          <SelectTrigger id="currency">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {Object.entries(CURRENCIES).map(([code, info]) => (
                              <SelectItem key={code} value={code}>
                                {info.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="description">الوصف</Label>
                      <Textarea
                        id="description"
                        placeholder="أضف تفاصيل الفاتورة..."
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        rows={4}
                        required
                      />
                    </div>
                  </TabsContent>

                  <TabsContent value="tamara" className="space-y-4 mt-4">
                    <div className="bg-gradient-to-r from-emerald-50 to-green-50 dark:from-emerald-950/20 dark:to-green-950/20 p-4 rounded-lg border border-emerald-200 dark:border-emerald-800 mb-4">
                      <p className="text-sm text-emerald-800 dark:text-emerald-200 font-medium">
                        🎉 اشتر الآن وادفع لاحقاً مع تمارا - قسّمها على 4 دفعات بدون فوائد
                      </p>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="title-tamara">اسم المنتج أو الخدمة</Label>
                      <Input
                        id="title-tamara"
                        placeholder="مثال: iPhone 15 Pro Max"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="amount-tamara">المبلغ الإجمالي</Label>
                        <Input
                          id="amount-tamara"
                          type="number"
                          step="0.01"
                          placeholder="0.00"
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="currency-tamara">العملة</Label>
                        <Select value={currency} onValueChange={(value) => setCurrency(value as CurrencyType)}>
                          <SelectTrigger id="currency-tamara">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {Object.entries(CURRENCIES).map(([code, info]) => (
                              <SelectItem key={code} value={code}>
                                {info.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    {amount && parseFloat(amount) > 0 && (
                      <div className="bg-muted p-4 rounded-lg space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-sm">المبلغ الإجمالي:</span>
                          <span className="font-bold text-lg">{parseFloat(amount).toFixed(3)} {CURRENCIES[currency].symbol}</span>
                        </div>
                        <div className="flex justify-between items-center text-emerald-600 dark:text-emerald-400">
                          <span className="text-sm">كل قسط (4 أقساط):</span>
                          <span className="font-bold">{(parseFloat(amount) / 4).toFixed(3)} {CURRENCIES[currency].symbol}</span>
                        </div>
                      </div>
                    )}

                    <div className="space-y-2">
                      <Label htmlFor="description-tamara">تفاصيل المنتج</Label>
                      <Textarea
                        id="description-tamara"
                        placeholder="أضف وصف المنتج أو الخدمة..."
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        rows={4}
                        required
                      />
                    </div>
                  </TabsContent>
                </Tabs>

                <Button 
                  type="submit" 
                  className="w-full bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-[var(--transition-smooth)]"
                  disabled={invoiceType === 'chalet' && !selectedChalet}
                >
                  إنشاء الفاتورة
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Links List */}
          <div>
            <h2 className="text-2xl font-bold text-foreground mb-6">الفواتير الإلكترونية</h2>
            {links.length === 0 ? (
              <Card className="shadow-[var(--shadow-card)]">
                <CardContent className="py-12 text-center">
                  <Link2 className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-50" />
                  <p className="text-muted-foreground">لا توجد فواتير بعد</p>
                  <p className="text-sm text-muted-foreground mt-1">قم بإنشاء فاتورتك الأولى للبدء</p>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-4">
                {links.reverse().map((link) => (
                  <PaymentLinkCard key={link.id} link={link} />
                ))}
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default Index;
