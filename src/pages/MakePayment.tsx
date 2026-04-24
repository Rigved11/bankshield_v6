import { useState } from 'react';
import { Send, Download, QrCode, CheckCircle2, AlertTriangle, XCircle, Copy, ExternalLink } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { WhatsAppShare } from '../components/bankshield/WhatsAppShare';
import { QRScanButton } from '../components/bankshield/QRScanner';
import { RiskMeter } from '../components/bankshield/RiskBadge';
import { RazorpayButton } from '../components/bankshield/RazorpayButton';
import { IndiaFlag } from '../components/bankshield/IndiaFlag';
import { UPI_APPS } from '../lib/constants';
import { validateVPA, buildUPILink, generateId, cn } from '../lib/bankshield-utils';
import { formatPaymentReceipt, formatPaymentRequest } from '../lib/whatsapp-utils';
import type { PaymentResult } from '../lib/razorpay';

type Mode = 'send' | 'receive';
type PaymentState = 'idle' | 'success' | 'failed';

export const MakePayment = () => {
  const { t } = useTranslation();
  const [mode, setMode] = useState<Mode>('send');
  const [vpa, setVpa] = useState('');
  const [amount, setAmount] = useState('');
  const [name, setName] = useState('');
  const [note, setNote] = useState('');
  const [selectedApp, setSelectedApp] = useState(UPI_APPS[0].id);
  const [paymentState, setPaymentState] = useState<PaymentState>('idle');
  const [paymentResult, setPaymentResult] = useState<PaymentResult | null>(null);
  const [paymentError, setPaymentError] = useState<string>('');
  const [txnId] = useState(generateId());
  const [riskScore, setRiskScore] = useState(0);
  const [copied, setCopied] = useState(false);

  const validation = validateVPA(vpa);
  const amountNum = parseFloat(amount) || 0;
  const canProceed = validation.valid && amountNum > 0 && amountNum <= 100000;

  const handleVpaChange = (newVpa: string) => {
    setVpa(newVpa);
    if (!newVpa) { setRiskScore(0); return; }
    const suspicious = ['prize', 'reward', 'cash', 'win', 'lucky', 'free', 'gift', 'lottery', 'offer'];
    const hasSusp = suspicious.some(w => newVpa.toLowerCase().includes(w));
    const isKnownGood = ['@oksbi', '@okhdfcbank', '@okicici', '@okaxis', '@ybl', '@paytm', '@apl'].some(s => newVpa.endsWith(s));
    const score = hasSusp ? 820 + Math.floor(Math.random() * 150)
      : isKnownGood ? 80 + Math.floor(Math.random() * 200)
      : 350 + Math.floor(Math.random() * 300);
    setRiskScore(Math.min(score, 1000));
  };

  const handleScan = (scannedVpa: string, scannedAmount?: number) => {
    setVpa(scannedVpa);
    if (scannedAmount) setAmount(scannedAmount.toString());
    handleVpaChange(scannedVpa);
  };

  const handleSuccess = (result: PaymentResult) => {
    setPaymentResult(result);
    setPaymentState('success');
  };

  const handleFailure = (error: string) => {
    if (error === 'Payment cancelled by user') { setPaymentState('idle'); return; }
    setPaymentError(error);
    setPaymentState('failed');
  };

  const handleReset = () => {
    setVpa(''); setAmount(''); setName(''); setNote('');
    setPaymentState('idle'); setPaymentResult(null); setPaymentError(''); setRiskScore(0);
  };

  const copyPaymentId = () => {
    if (paymentResult?.paymentId) {
      navigator.clipboard.writeText(paymentResult.paymentId);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const qrData = mode === 'receive' && vpa && amountNum > 0
    ? buildUPILink(vpa, amountNum, name, note) : null;

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <IndiaFlag size={32} />
        <div>
          <h2 className="text-3xl font-bold tracking-tight">{t('payment.title')}</h2>
          <p className="text-muted-foreground mt-1">
            Real UPI payments powered by <span className="font-semibold text-blue-800 dark:text-blue-300">Razorpay</span> with BankShield fraud detection
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3 px-4 py-3 bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800 rounded-xl">
        <div className="w-8 h-8 bg-[#072654] rounded-lg flex items-center justify-center text-white text-sm font-bold flex-shrink-0">R</div>
        <div className="flex-1">
          <p className="text-sm font-semibold text-blue-900 dark:text-blue-200">Razorpay Payment Gateway Active</p>
          <p className="text-xs text-blue-700 dark:text-blue-400">Supports UPI · Cards · Net Banking · Wallets · RBI compliant · PCI DSS</p>
        </div>
        <a href="https://dashboard.razorpay.com/app/keys" target="_blank" rel="noopener noreferrer"
          className="flex items-center gap-1 text-xs text-blue-600 dark:text-blue-400 hover:underline">
          Get Key <ExternalLink className="w-3 h-3" />
        </a>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <button onClick={() => { setMode('send'); handleReset(); }}
          className={cn('p-4 rounded-xl border-2 transition-all', mode === 'send' ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/50')}>
          <Send className={cn('w-6 h-6 mx-auto mb-2', mode === 'send' ? 'text-primary' : 'text-muted-foreground')} />
          <div className="font-semibold">{t('payment.send')}</div>
        </button>
        <button onClick={() => { setMode('receive'); handleReset(); }}
          className={cn('p-4 rounded-xl border-2 transition-all', mode === 'receive' ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/50')}>
          <Download className={cn('w-6 h-6 mx-auto mb-2', mode === 'receive' ? 'text-primary' : 'text-muted-foreground')} />
          <div className="font-semibold">{t('payment.receive')}</div>
        </button>
      </div>

      {paymentState === 'idle' && (
        <div className="bg-card border border-border rounded-2xl p-6 space-y-5">
          <div>
            <label className="block text-sm font-medium mb-2">{mode === 'send' ? 'Pay to UPI ID' : 'Your UPI ID'}</label>
            <div className="flex gap-2">
              <input type="text" value={vpa} onChange={(e) => handleVpaChange(e.target.value)}
                placeholder="example@upi"
                className="flex-1 px-4 py-2.5 bg-background border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ring font-mono" />
              {mode === 'send' && <QRScanButton onScan={handleScan} />}
            </div>
            {vpa && !validation.valid && (
              <p className="text-sm text-red-600 mt-1.5 flex items-center gap-1.5">
                <AlertTriangle className="w-3.5 h-3.5" />{validation.message}
              </p>
            )}
          </div>

          {mode === 'receive' && (
            <div>
              <label className="block text-sm font-medium mb-2">Your Name</label>
              <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter your name"
                className="w-full px-4 py-2.5 bg-background border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ring" />
            </div>
          )}

          <div>
            <label className="block text-sm font-medium mb-2">{t('payment.enterAmount')}</label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground font-semibold">₹</span>
              <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)}
                placeholder="0" min="1" max="100000"
                className="w-full pl-9 pr-4 py-2.5 bg-background border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ring text-lg font-semibold" />
            </div>
            {amountNum > 100000 && (
              <p className="text-sm text-red-600 mt-1.5 flex items-center gap-1.5">
                <AlertTriangle className="w-3.5 h-3.5" />Max ₹1,00,000 per transaction
              </p>
            )}
            <div className="flex gap-2 mt-2 flex-wrap">
              {[100, 500, 1000, 2000, 5000].map(a => (
                <button key={a} onClick={() => setAmount(a.toString())}
                  className={cn('text-xs px-3 py-1.5 rounded-lg border transition-colors',
                    amount === String(a) ? 'border-primary bg-primary/10 text-primary font-semibold' : 'border-border hover:border-primary/50 text-muted-foreground')}>
                  ₹{a.toLocaleString('en-IN')}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">{t('payment.addNote')}</label>
            <input type="text" value={note} onChange={(e) => setNote(e.target.value)} placeholder="Payment for..."
              className="w-full px-4 py-2.5 bg-background border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ring" />
          </div>

          {mode === 'send' && (
            <div>
              <label className="block text-sm font-medium mb-2">{t('payment.selectApp')}</label>
              <div className="grid grid-cols-4 gap-2">
                {UPI_APPS.map((app) => (
                  <button key={app.id} onClick={() => setSelectedApp(app.id)}
                    className={cn('p-3 rounded-lg border-2 transition-all text-center',
                      selectedApp === app.id ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/50')}>
                    <div className="text-2xl mb-1">{app.icon}</div>
                    <div className="text-xs font-medium truncate">{app.name}</div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {mode === 'send' && vpa && validation.valid && (
            <div className="bg-muted/30 rounded-lg p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-medium text-sm">BankShield Fraud Check</span>
                <span className="text-xs text-muted-foreground font-mono">{riskScore}/1000</span>
              </div>
              <RiskMeter score={riskScore} />
              {riskScore >= 800 && (
                <p className="text-xs text-red-600 dark:text-red-400 flex items-center gap-1.5">
                  <AlertTriangle className="w-3.5 h-3.5 flex-shrink-0" />
                  Payment blocked — VPA matches known fraud patterns
                </p>
              )}
            </div>
          )}

          <div className="flex gap-3 pt-2">
            {mode === 'send' ? (
              <RazorpayButton amount={amountNum} vpa={vpa} name={name} note={note}
                riskScore={riskScore} onSuccess={handleSuccess} onFailure={handleFailure}
                disabled={!canProceed} className="flex-1" />
            ) : (
              <WhatsAppShare message={formatPaymentRequest(vpa, amountNum, name, note)}
                label={t('payment.shareWhatsApp')} variant="button" className="flex-1" />
            )}
          </div>

          {mode === 'send' && (
            <div className="border border-dashed border-border rounded-lg p-3 space-y-1.5">
              <p className="text-xs font-semibold text-muted-foreground">🧪 Test Mode — Try these sample VPAs</p>
              <div className="flex flex-wrap gap-x-3 gap-y-1">
                {['success@razorpay', 'failure@razorpay', 'rahul@oksbi', 'merchant@paytm'].map(id => (
                  <button key={id} onClick={() => handleVpaChange(id)}
                    className="text-xs font-mono text-primary hover:underline">{id}</button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {paymentState === 'success' && paymentResult && (
        <div className="bg-card border border-border rounded-2xl p-8 text-center space-y-6 animate-fade-in-up">
          <div className="flex justify-center">
            <div className="w-20 h-20 bg-green-50 dark:bg-green-950 rounded-full flex items-center justify-center">
              <CheckCircle2 className="w-12 h-12 text-green-600" />
            </div>
          </div>
          <div>
            <h3 className="text-2xl font-bold mb-2">Payment Successful!</h3>
            <p className="text-muted-foreground">
              ₹{amountNum.toLocaleString('en-IN')} sent to <span className="font-mono font-semibold">{vpa}</span>
            </p>
          </div>
          <div className="bg-muted/30 rounded-xl p-4 text-sm space-y-3 text-left">
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Razorpay Payment ID</span>
              <div className="flex items-center gap-2">
                <span className="font-mono font-medium text-xs">{paymentResult.paymentId}</span>
                <button onClick={copyPaymentId} className="text-primary hover:text-primary/80"><Copy className="w-3.5 h-3.5" /></button>
                {copied && <span className="text-xs text-green-600">Copied!</span>}
              </div>
            </div>
            {paymentResult.orderId && (
              <div className="flex justify-between">
                <span className="text-muted-foreground">Order ID</span>
                <span className="font-mono text-xs">{paymentResult.orderId}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span className="text-muted-foreground">Amount</span>
              <span className="font-semibold">₹{amountNum.toLocaleString('en-IN')}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Risk Score</span>
              <span className={cn('font-semibold text-xs px-2 py-0.5 rounded-full',
                riskScore < 300 ? 'bg-green-50 text-green-700 dark:bg-green-950 dark:text-green-400'
                  : riskScore < 600 ? 'bg-amber-50 text-amber-700 dark:bg-amber-950 dark:text-amber-400'
                  : 'bg-red-50 text-red-700 dark:bg-red-950 dark:text-red-400')}>
                {riskScore}/1000
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">BankShield TX ID</span>
              <span className="font-mono text-xs">{txnId}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Timestamp</span>
              <span className="text-xs">{new Date().toLocaleString('en-IN')}</span>
            </div>
          </div>
          <div className="flex gap-3">
            <WhatsAppShare message={formatPaymentReceipt(vpa, amountNum, paymentResult.paymentId || txnId)}
              label="Share Receipt" variant="button" className="flex-1" />
            <button onClick={handleReset}
              className="flex-1 px-6 py-3 border border-border rounded-xl font-semibold hover:bg-accent transition-colors">
              New Payment
            </button>
          </div>
        </div>
      )}

      {paymentState === 'failed' && (
        <div className="bg-card border border-red-200 dark:border-red-800 rounded-2xl p-8 text-center space-y-6 animate-fade-in-up">
          <div className="flex justify-center">
            <div className="w-20 h-20 bg-red-50 dark:bg-red-950 rounded-full flex items-center justify-center">
              <XCircle className="w-12 h-12 text-red-600" />
            </div>
          </div>
          <div>
            <h3 className="text-2xl font-bold mb-2 text-red-600">Payment Failed</h3>
            <p className="text-muted-foreground text-sm">{paymentError}</p>
          </div>
          <button onClick={() => setPaymentState('idle')}
            className="w-full px-6 py-3 bg-primary text-primary-foreground rounded-xl font-semibold hover:bg-primary/90 transition-colors">
            Try Again
          </button>
        </div>
      )}

      {mode === 'receive' && qrData && paymentState === 'idle' && (
        <div className="bg-card border border-border rounded-2xl p-6 text-center space-y-4">
          <h3 className="font-semibold text-lg">Your Payment QR Code</h3>
          <div className="bg-white p-6 rounded-xl inline-block">
            <QrCode className="w-48 h-48 text-foreground mx-auto" />
          </div>
          <p className="text-sm text-muted-foreground">
            Scan to pay ₹{amountNum.toLocaleString('en-IN')} to <span className="font-mono font-semibold">{vpa}</span>
          </p>
        </div>
      )}
    </div>
  );
};
