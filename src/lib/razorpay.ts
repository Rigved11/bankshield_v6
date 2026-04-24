// ============================================================
// BankShield Pro — Razorpay Integration
// ============================================================
// Replace RAZORPAY_KEY_ID with your actual key from
// https://dashboard.razorpay.com/app/keys
// For TEST mode use: rzp_test_XXXXXXXXXXXXXXXX
// For LIVE mode use: rzp_live_XXXXXXXXXXXXXXXX
// ============================================================

export const RAZORPAY_KEY_ID = 'rzp_test_ShJVr1bV1AxAj4';



export interface RazorpayOptions {
  key: string;
  amount: number;          // in paise (₹1 = 100 paise)
  currency: string;
  name: string;
  description: string;
  order_id?: string;
  prefill?: {
    name?: string;
    email?: string;
    contact?: string;
    vpa?: string;          // UPI VPA for direct UPI pre-fill
  };
  notes?: Record<string, string>;
  theme?: { color: string };
  method?: {
    upi?: boolean;
    card?: boolean;
    netbanking?: boolean;
    wallet?: boolean;
  };
  handler?: (response: RazorpaySuccessResponse) => void;
  modal?: {
    ondismiss?: () => void;
    confirm_close?: boolean;
  };
}

export interface RazorpaySuccessResponse {
  razorpay_payment_id: string;
  razorpay_order_id?: string;
  razorpay_signature?: string;
}

export interface RazorpayError {
  code: string;
  description: string;
  source: string;
  step: string;
  reason: string;
  metadata?: {
    order_id?: string;
    payment_id?: string;
  };
}

export interface PaymentResult {
  success: boolean;
  paymentId?: string;
  orderId?: string;
  error?: string;
  amount: number;
  vpa?: string;
  method?: string;
}

// Load Razorpay SDK dynamically
export const loadRazorpayScript = (): Promise<boolean> => {
  return new Promise((resolve) => {
    if ((window as any).Razorpay) {
      resolve(true);
      return;
    }
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.head.appendChild(script);
  });
};

// Calculate risk-adjusted payment description
export const getRiskNote = (score: number): string => {
  if (score >= 800) return '⚠️ HIGH RISK — Payment blocked by BankShield';
  if (score >= 600) return '⚠️ CAUTION — Flagged by BankShield fraud engine';
  if (score >= 300) return '✓ MEDIUM risk — Monitor this transaction';
  return '✅ LOW risk — BankShield verified safe';
};

// Initiate Razorpay checkout
export const initiateRazorpayPayment = async (
  amount: number,
  vpa: string,
  name: string,
  note: string,
  riskScore: number,
  onSuccess: (result: PaymentResult) => void,
  onFailure: (error: string) => void
): Promise<void> => {
  const loaded = await loadRazorpayScript();
  if (!loaded) {
    onFailure('Failed to load Razorpay SDK. Check your internet connection.');
    return;
  }

  const amountPaise = Math.round(amount * 100); // Convert ₹ to paise

  const options: RazorpayOptions = {
    key: RAZORPAY_KEY_ID,
    amount: amountPaise,
    currency: 'INR',
    name: 'BankShield Pro',
    description: note || `UPI Payment to ${vpa}`,
    prefill: {
      vpa,
      name: name || undefined,
    },
    notes: {
      vpa,
      risk_score: riskScore.toString(),
      risk_note: getRiskNote(riskScore),
      source: 'BankShield Pro v6.0.0',
    },
    theme: { color: '#2563eb' },
    method: {
      upi: true,
      card: true,
      netbanking: true,
      wallet: true,
    },
    handler: (response: RazorpaySuccessResponse) => {
      onSuccess({
        success: true,
        paymentId: response.razorpay_payment_id,
        orderId: response.razorpay_order_id,
        amount,
        vpa,
        method: 'UPI',
      });
    },
    modal: {
      ondismiss: () => onFailure('Payment cancelled by user'),
      confirm_close: true,
    },
  };

  try {
    const rzp = new (window as any).Razorpay(options);
    rzp.on('payment.failed', (response: { error: RazorpayError }) => {
      onFailure(response.error.description || 'Payment failed');
    });
    rzp.open();
  } catch (err) {
    onFailure('Failed to open Razorpay checkout. Please try again.');
  }
};