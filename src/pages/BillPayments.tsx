import { useState } from 'react';
import { Zap, Flame, Droplets, Wifi, Smartphone, CreditCard, Shield, CheckCircle2, Clock, AlertTriangle } from 'lucide-react';
import { cn } from '../lib/bankshield-utils';

type BillCategory = 'electricity' | 'gas' | 'water' | 'broadband' | 'mobile' | 'subscription';

interface Bill {
  id: string;
  category: BillCategory;
  provider: string;
  accountId: string;
  dueDate: string;
  amount: number;
  status: 'due' | 'overdue' | 'paid';
}

const CATEGORY_CONFIG: Record<BillCategory, { icon: React.FC<{ className?: string }>, label: string, color: string, bg: string }> = {
  electricity: { icon: Zap, label: 'Electricity', color: 'text-yellow-600', bg: 'bg-yellow-50 dark:bg-yellow-950' },
  gas:         { icon: Flame, label: 'Gas', color: 'text-orange-600', bg: 'bg-orange-50 dark:bg-orange-950' },
  water:       { icon: Droplets, label: 'Water', color: 'text-blue-600', bg: 'bg-blue-50 dark:bg-blue-950' },
  broadband:   { icon: Wifi, label: 'Broadband', color: 'text-purple-600', bg: 'bg-purple-50 dark:bg-purple-950' },
  mobile:      { icon: Smartphone, label: 'Mobile', color: 'text-green-600', bg: 'bg-green-50 dark:bg-green-950' },
  subscription:{ icon: CreditCard, label: 'Subscription', color: 'text-pink-600', bg: 'bg-pink-50 dark:bg-pink-950' },
};

const MOCK_BILLS: Bill[] = [
  { id: '1', category: 'electricity', provider: 'MSEDCL', accountId: 'MH2034567', dueDate: 'Apr 28, 2026', amount: 1840, status: 'due' },
  { id: '2', category: 'mobile', provider: 'Jio', accountId: '+91 98765 43210', dueDate: 'Apr 25, 2026', amount: 299, status: 'overdue' },
  { id: '3', category: 'broadband', provider: 'ACT Fibernet', accountId: 'ACT-98341', dueDate: 'May 1, 2026', amount: 999, status: 'due' },
  { id: '4', category: 'subscription', provider: 'Netflix', accountId: 'rugved@gmail.com', dueDate: 'May 5, 2026', amount: 649, status: 'due' },
  { id: '5', category: 'gas', provider: 'Mahanagar Gas', accountId: 'MGL-44521', dueDate: 'Apr 20, 2026', amount: 680, status: 'paid' },
];

const QUICK_RECHARGE_PLANS = [
  { amount: 149, validity: '24 days', data: '1 GB/day', tag: '' },
  { amount: 239, validity: '28 days', data: '1.5 GB/day', tag: 'Popular' },
  { amount: 299, validity: '28 days', data: '2 GB/day', tag: 'Best Value' },
  { amount: 449, validity: '56 days', data: '1.5 GB/day', tag: '' },
];

export const BillPayments = () => {
  const [activeTab, setActiveTab] = useState<'bills' | 'recharge' | 'subscriptions'>('bills');
  const [payingId, setPayingId] = useState<string | null>(null);
  const [paidIds, setPaidIds] = useState<Set<string>>(new Set());
  const [phone, setPhone] = useState('+91 98765 43210');
  const [selectedPlan, setSelectedPlan] = useState<number | null>(null);

  const pendingBills = MOCK_BILLS.filter(b => b.status !== 'paid' && !paidIds.has(b.id));
  const paidBills = MOCK_BILLS.filter(b => b.status === 'paid' || paidIds.has(b.id));
  const totalDue = pendingBills.reduce((s, b) => s + b.amount, 0);

  const handlePay = (id: string) => {
    setPayingId(id);
    setTimeout(() => {
      setPaidIds(prev => new Set([...prev, id]));
      setPayingId(null);
    }, 1800);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Bills & Recharges</h2>
        <p className="text-muted-foreground mt-1">Pay bills and recharge — all in one place</p>
      </div>

      {/* Summary banner */}
      {pendingBills.length > 0 && (
        <div className="bg-amber-50 dark:bg-amber-950 border border-amber-200 dark:border-amber-800 rounded-2xl p-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Clock className="w-6 h-6 text-amber-600" />
            <div>
              <p className="font-semibold text-amber-900 dark:text-amber-200">{pendingBills.length} bills pending</p>
              <p className="text-sm text-amber-700 dark:text-amber-400">Total due: ₹{totalDue.toLocaleString('en-IN')}</p>
            </div>
          </div>
          <button
            onClick={() => pendingBills.forEach(b => handlePay(b.id))}
            className="px-4 py-2 bg-amber-600 text-white rounded-xl text-sm font-semibold hover:bg-amber-700 transition-colors"
          >
            Pay All
          </button>
        </div>
      )}

      {/* Tabs */}
      <div className="flex gap-1 bg-muted/50 rounded-xl p-1">
        {(['bills', 'recharge', 'subscriptions'] as const).map(t => (
          <button
            key={t}
            onClick={() => setActiveTab(t)}
            className={cn(
              'flex-1 py-2.5 px-3 rounded-lg text-sm font-medium transition-all capitalize',
              activeTab === t ? 'bg-card shadow-sm text-foreground' : 'text-muted-foreground hover:text-foreground'
            )}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Bills tab */}
      {activeTab === 'bills' && (
        <div className="space-y-3">
          {pendingBills.map(bill => {
            const cfg = CATEGORY_CONFIG[bill.category];
            const Icon = cfg.icon;
            const isPaying = payingId === bill.id;
            return (
              <div key={bill.id} className="bg-card border border-border rounded-2xl p-5 flex items-center gap-4">
                <div className={cn('p-3 rounded-xl', cfg.bg)}>
                  <Icon className={cn('w-6 h-6', cfg.color)} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="font-semibold">{bill.provider}</p>
                    {bill.status === 'overdue' && (
                      <span className="flex items-center gap-1 text-xs text-red-600 bg-red-50 dark:bg-red-950 px-2 py-0.5 rounded-full">
                        <AlertTriangle className="w-3 h-3" /> Overdue
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground">{bill.accountId}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">Due: {bill.dueDate}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-lg">₹{bill.amount.toLocaleString()}</p>
                  <button
                    onClick={() => handlePay(bill.id)}
                    disabled={isPaying}
                    className="mt-1.5 px-4 py-1.5 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary/90 disabled:opacity-60 transition-colors flex items-center gap-1.5"
                  >
                    {isPaying ? (
                      <><div className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin" />Paying…</>
                    ) : 'Pay Now'}
                  </button>
                </div>
              </div>
            );
          })}

          {paidBills.length > 0 && (
            <div className="mt-6">
              <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">Recently Paid</h3>
              <div className="space-y-2">
                {paidBills.map(bill => {
                  const cfg = CATEGORY_CONFIG[bill.category];
                  const Icon = cfg.icon;
                  return (
                    <div key={bill.id} className="bg-card border border-border rounded-xl p-4 flex items-center gap-3 opacity-60">
                      <div className={cn('p-2.5 rounded-xl', cfg.bg)}>
                        <Icon className={cn('w-5 h-5', cfg.color)} />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-sm">{bill.provider}</p>
                        <p className="text-xs text-muted-foreground">{bill.accountId}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold">₹{bill.amount.toLocaleString()}</span>
                        <CheckCircle2 className="w-5 h-5 text-green-600" />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Recharge tab */}
      {activeTab === 'recharge' && (
        <div className="space-y-6">
          <div className="bg-card border border-border rounded-2xl p-5 space-y-4">
            <h3 className="font-semibold">Mobile Recharge</h3>
            <div>
              <label className="text-sm font-medium mb-2 block">Mobile Number</label>
              <div className="flex gap-2">
                <input
                  type="tel"
                  value={phone}
                  onChange={e => setPhone(e.target.value)}
                  className="flex-1 px-4 py-2.5 bg-background border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ring"
                />
                <button className="px-4 py-2.5 bg-secondary rounded-lg text-sm font-medium hover:bg-accent transition-colors">
                  Detect Operator
                </button>
              </div>
              <p className="text-xs text-muted-foreground mt-1">Detected: <span className="font-medium text-foreground">Jio — Maharashtra</span></p>
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-3">Popular Plans</h3>
            <div className="grid grid-cols-2 gap-3">
              {QUICK_RECHARGE_PLANS.map((plan, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedPlan(i)}
                  className={cn(
                    'relative p-4 border-2 rounded-2xl text-left transition-all',
                    selectedPlan === i ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/50'
                  )}
                >
                  {plan.tag && (
                    <span className="absolute top-2 right-2 text-xs bg-primary text-primary-foreground px-2 py-0.5 rounded-full">
                      {plan.tag}
                    </span>
                  )}
                  <p className="text-2xl font-bold">₹{plan.amount}</p>
                  <p className="text-sm text-muted-foreground mt-1">{plan.validity} • {plan.data}</p>
                </button>
              ))}
            </div>
          </div>

          {selectedPlan !== null && (
            <button className="w-full py-3 bg-primary text-primary-foreground rounded-xl font-semibold hover:bg-primary/90 transition-colors flex items-center justify-center gap-2">
              <Shield className="w-5 h-5" />
              Recharge ₹{QUICK_RECHARGE_PLANS[selectedPlan].amount} — Fraud-Safe
            </button>
          )}
        </div>
      )}

      {/* Subscriptions tab */}
      {activeTab === 'subscriptions' && (
        <div className="space-y-3">
          {[
            { name: 'Netflix', icon: '🎬', price: 649, cycle: 'Monthly', next: 'May 5', color: 'text-red-600 bg-red-50 dark:bg-red-950' },
            { name: 'Spotify Premium', icon: '🎵', price: 119, cycle: 'Monthly', next: 'May 12', color: 'text-green-600 bg-green-50 dark:bg-green-950' },
            { name: 'YouTube Premium', icon: '▶️', price: 189, cycle: 'Monthly', next: 'May 18', color: 'text-red-500 bg-red-50 dark:bg-red-950' },
            { name: 'Amazon Prime', icon: '📦', price: 1499, cycle: 'Annual', next: 'Dec 2026', color: 'text-blue-600 bg-blue-50 dark:bg-blue-950' },
          ].map((sub, i) => (
            <div key={i} className="bg-card border border-border rounded-2xl p-5 flex items-center gap-4">
              <div className={cn('w-12 h-12 rounded-xl flex items-center justify-center text-2xl', sub.color.split(' ')[1])}>
                {sub.icon}
              </div>
              <div className="flex-1">
                <p className="font-semibold">{sub.name}</p>
                <p className="text-sm text-muted-foreground">{sub.cycle} • Renews {sub.next}</p>
              </div>
              <div className="text-right">
                <p className="font-bold">₹{sub.price.toLocaleString()}</p>
                <p className="text-xs text-muted-foreground">{sub.cycle === 'Annual' ? '/year' : '/month'}</p>
              </div>
            </div>
          ))}
          <div className="bg-muted/30 rounded-2xl p-4 flex items-center justify-between">
            <p className="text-sm text-muted-foreground">Monthly subscription spend</p>
            <p className="font-bold text-lg">₹957</p>
          </div>
        </div>
      )}
    </div>
  );
};
