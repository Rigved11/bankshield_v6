import { MessageCircle } from 'lucide-react';
import type { Transaction } from '../../types/bankshield';
import { openWhatsApp, formatTransactionMessage, formatFraudAlert } from '../../lib/whatsapp-utils';
import { cn } from '../../lib/bankshield-utils';

interface WhatsAppShareProps {
  transaction?: Transaction;
  message?: string;
  label?: string;
  variant?: 'button' | 'icon' | 'pill';
  className?: string;
}

export const WhatsAppShare = ({
  transaction,
  message,
  label = 'Share',
  variant = 'pill',
  className,
}: WhatsAppShareProps) => {
  const handleShare = () => {
    const text = message
      ? message
      : transaction
        ? transaction.riskScore > 700
          ? formatFraudAlert(transaction)
          : formatTransactionMessage(transaction)
        : 'BankShield Pro — Secure UPI Payment';
    openWhatsApp(text);
  };

  if (variant === 'icon') {
    return (
      <button
        onClick={handleShare}
        className={cn(
          'p-1.5 rounded-lg text-green-600 hover:bg-green-50 dark:hover:bg-green-950 transition-colors',
          className
        )}
        title="Share via WhatsApp"
      >
        <MessageCircle className="w-4 h-4" />
      </button>
    );
  }

  if (variant === 'button') {
    return (
      <button
        onClick={handleShare}
        className={cn(
          'flex items-center gap-2 px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg text-sm font-medium transition-colors',
          className
        )}
      >
        <MessageCircle className="w-4 h-4" />
        {label}
      </button>
    );
  }

  return (
    <button
      onClick={handleShare}
      className={cn(
        'flex items-center gap-1.5 px-3 py-1.5 bg-green-50 hover:bg-green-100 dark:bg-green-950 dark:hover:bg-green-900 text-green-700 dark:text-green-400 rounded-full text-xs font-medium transition-colors border border-green-200 dark:border-green-800',
        className
      )}
    >
      <MessageCircle className="w-3.5 h-3.5" />
      {label}
    </button>
  );
};
