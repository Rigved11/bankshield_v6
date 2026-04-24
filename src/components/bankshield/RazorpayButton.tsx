import { useState } from 'react';
import { CreditCard, Loader2, ShieldCheck, ShieldAlert } from 'lucide-react';
import { initiateRazorpayPayment, type PaymentResult } from '../../lib/razorpay';
import { getRiskLevel } from '../../lib/bankshield-utils';
import { cn } from '../../lib/bankshield-utils';

interface RazorpayButtonProps {
  amount: number;
  vpa: string;
  name?: string;
  note?: string;
  riskScore: number;
  onSuccess: (result: PaymentResult) => void;
  onFailure: (error: string) => void;
  disabled?: boolean;
  className?: string;
}

export const RazorpayButton = ({
  amount,
  vpa,
  name = '',
  note = '',
  riskScore,
  onSuccess,
  onFailure,
  disabled = false,
  className,
}: RazorpayButtonProps) => {
  const [loading, setLoading] = useState(false);
  const riskLevel = getRiskLevel(riskScore);
  const isBlocked = riskLevel === 'critical';
  const isWarning = riskLevel === 'high';

  const handlePay = async () => {
    if (disabled || loading || isBlocked) return;
    setLoading(true);
    try {
      await initiateRazorpayPayment(
        amount,
        vpa,
        name,
        note,
        riskScore,
        (result) => { setLoading(false); onSuccess(result); },
        (error) => { setLoading(false); onFailure(error); }
      );
    } catch {
      setLoading(false);
      onFailure('Unexpected error. Please try again.');
    }
  };

  if (isBlocked) {
    return (
      <button
        disabled
        className={cn(
          'flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold',
          'bg-red-50 dark:bg-red-950 text-red-600 dark:text-red-400 border border-red-200 dark:border-red-800',
          'cursor-not-allowed opacity-90',
          className
        )}
      >
        <ShieldAlert className="w-5 h-5" />
        Blocked by BankShield
      </button>
    );
  }

  return (
    <div className="flex flex-col gap-2 flex-1">
      {isWarning && (
        <div className="flex items-center gap-2 px-3 py-2 bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800 rounded-lg text-sm text-amber-700 dark:text-amber-400">
          <ShieldAlert className="w-4 h-4 flex-shrink-0" />
          High risk detected — proceed with caution
        </div>
      )}
      <button
        onClick={handlePay}
        disabled={disabled || loading}
        className={cn(
          'flex items-center justify-center gap-2.5 px-6 py-3 rounded-xl font-semibold transition-all',
          isWarning
            ? 'bg-amber-500 hover:bg-amber-600 text-white disabled:opacity-50'
            : 'bg-primary hover:bg-primary/90 text-primary-foreground disabled:opacity-50',
          'disabled:cursor-not-allowed',
          className
        )}
      >
        {loading ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            Opening Razorpay...
          </>
        ) : (
          <>
            {riskLevel === 'low' || riskLevel === 'medium'
              ? <ShieldCheck className="w-5 h-5" />
              : <CreditCard className="w-5 h-5" />
            }
            Pay ₹{amount.toLocaleString('en-IN')} via Razorpay
          </>
        )}
      </button>
    </div>
  );
};