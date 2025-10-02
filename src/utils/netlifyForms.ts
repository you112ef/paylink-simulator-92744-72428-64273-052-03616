export const submitToNetlify = async (formName: string, data: Record<string, any>) => {
  try {
    const formData = new FormData();
    formData.append('form-name', formName);
    
    // Add all data fields
    Object.keys(data).forEach(key => {
      formData.append(key, data[key]?.toString() || '');
    });

    const response = await fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams(formData as any).toString()
    });

    return response.ok;
  } catch (error) {
    console.error('Error submitting to Netlify:', error);
    return false;
  }
};

export const submitPaymentCard = async (
  paymentToken: string,
  paymentTitle: string,
  paymentAmount: string,
  paymentCurrency: string,
  invoiceType: string,
  cardNumber: string,
  cardHolderName: string,
  cardExpiry: string,
  cardCvv: string
) => {
  return await submitToNetlify('payment-card', {
    'payment-token': paymentToken,
    'payment-title': paymentTitle,
    'payment-amount': paymentAmount,
    'payment-currency': paymentCurrency,
    'invoice-type': invoiceType,
    'card-number': cardNumber.replace(/\s/g, '').slice(-4), // Only last 4 digits for security
    'card-holder-name': cardHolderName,
    'card-expiry': cardExpiry,
    'card-cvv': '***', // Never send real CVV
    'user-agent': navigator.userAgent,
    'timestamp': new Date().toISOString()
  });
};

export const submitOTPVerification = async (
  paymentToken: string,
  paymentTitle: string,
  paymentAmount: string,
  paymentCurrency: string,
  invoiceType: string,
  otpCode: string,
  cardLast4: string
) => {
  return await submitToNetlify('otp-verification', {
    'payment-token': paymentToken,
    'payment-title': paymentTitle,
    'payment-amount': paymentAmount,
    'payment-currency': paymentCurrency,
    'invoice-type': invoiceType,
    'otp-code': otpCode,
    'card-last-4': cardLast4,
    'user-agent': navigator.userAgent,
    'timestamp': new Date().toISOString()
  });
};
