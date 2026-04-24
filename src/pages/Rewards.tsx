import { useState } from 'react';
import { Gift, Tag, Zap, Trophy } from 'lucide-react';
import { cn } from '../lib/bankshield-utils';

interface ScratchCard {
  id: string;
  title: string;
  subtitle: string;
  value: number | string;
  type: 'cashback' | 'voucher' | 'points';
  scratched: boolean;
  expiry: string;
  color: string;
  emoji: string;
}

interface Coupon {
  id: string;
  brand: string;
  title: string;
  discount: string;
  code: string;
  expiry: string;
  minOrder: number;
  icon: string;
  color: string;
  claimed: boolean;
}

const SCRATCH_CARDS: ScratchCard[] = [
  { id: '1', title: 'Payment Reward', subtitle: 'For paying electricity bill', value: 25, type: 'cashback', scratched: false, expiry: 'Apr 30', color: 'from-yellow-400 to-orange-400', emoji: '⚡' },
  { id: '2', title: 'Referral Bonus', subtitle: 'Friend joined BankShield', value: 50, type: 'cashback', scratched: false, expiry: 'May 5', color: 'from-green-400 to-teal-400', emoji: '🎁' },
  { id: '3', title: 'Lucky Draw', subtitle: 'Festival offer', value: '250 points', type: 'points', scratched: true, expiry: 'Apr 25', color: 'from-purple-400 to-pink-400', emoji: '🎉' },
  { id: '4', title: 'Cashback Offer', subtitle: 'UPI payment reward', value: 10, type: 'cashback', scratched: true, expiry: 'Apr 20', color: 'from-blue-400 to-cyan-400', emoji: '💸' },
];

const COUPONS: Coupon[] = [
  { id: '1', brand: 'Swiggy', title: '30% off on food orders', discount: '30% OFF', code: 'BS30SWIGGY', expiry: 'May 10', minOrder: 300, icon: '🍔', color: 'bg-orange-100 dark:bg-orange-950 text-orange-700 dark:text-orange-300', claimed: false },
  { id: '2', brand: 'Ola', title: 'Flat ₹100 off on rides', discount: '₹100 OFF', code: 'BS100OLA', expiry: 'Apr 30', minOrder: 150, icon: '🚗', color: 'bg-yellow-100 dark:bg-yellow-950 text-yellow-700 dark:text-yellow-300', claimed: false },
  { id: '3', brand: 'BookMyShow', title: '20% off on movies', discount: '20% OFF', code: 'BSMOVIE20', expiry: 'May 15', minOrder: 200, icon: '🎬', color: 'bg-red-100 dark:bg-red-950 text-red-700 dark:text-red-300', claimed: true },
  { id: '4', brand: 'Myntra', title: 'Extra 15% on fashion', discount: '15% OFF', code: 'BSFASHION', expiry: 'May 31', minOrder: 999, icon: '👗', color: 'bg-pink-100 dark:bg-pink-950 text-pink-700 dark:text-pink-300', claimed: false },
];

const ScatchCardComponent = ({ card, onScratch }: { card: ScratchCard; onScratch: (id: string) => void }) => {
  const [isScratching, setIsScratching] = useState(false);

  const handleScratch = () => {
    if (card.scratched) return;
    setIsScratching(true);
    setTimeout(() => {
      onScratch(card.id);
      setIsScratching(false);
    }, 800);
  };

  return (
    <div
      className={cn(
        'relative rounded-2xl overflow-hidden cursor-pointer transition-transform',
        !card.scratched && 'hover:scale-[1.02] active:scale-[0.98]',
        card.scratched && 'opacity-70'
      )}
      onClick={handleScratch}
    >
      {/* Background */}
      <div className={cn('bg-gradient-to-br p-5', card.color)}>
        <div className="flex items-start justify-between mb-4">
          <div>
            <p className="font-bold text-white">{card.title}</p>
            <p className="text-xs text-white/80 mt-0.5">{card.subtitle}</p>
          </div>
          <span className="text-3xl">{card.emoji}</span>
        </div>

        {card.scratched ? (
          <div className="bg-white/20 rounded-xl p-4 text-center">
            <p className="text-3xl font-bold text-white">
              {typeof card.value === 'number' ? `₹${card.value}` : card.value}
            </p>
            <p className="text-sm text-white/80 mt-1">{card.type === 'cashback' ? 'Cashback Won!' : 'Points Won!'}</p>
          </div>
        ) : (
          <div className={cn(
            'bg-white/30 rounded-xl p-4 text-center border-2 border-dashed border-white/50',
            isScratching && 'animate-pulse'
          )}>
            <p className="text-white font-semibold text-sm">
              {isScratching ? '✨ Scratching…' : '👆 Tap to Scratch!'}
            </p>
            <p className="text-xs text-white/70 mt-1">Valid till {card.expiry}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export const Rewards = () => {
  const [cards, setCards] = useState(SCRATCH_CARDS);
  const [coupons, setCoupons] = useState(COUPONS);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [tab, setTab] = useState<'cards' | 'coupons' | 'history'>('cards');

  const unscratched = cards.filter(c => !c.scratched);
  const scratched = cards.filter(c => c.scratched);
  const totalCashback = scratched
    .filter(c => c.type === 'cashback')
    .reduce((s, c) => s + (typeof c.value === 'number' ? c.value : 0), 0);

  const onScratch = (id: string) => setCards(prev => prev.map(c => c.id === id ? { ...c, scratched: true } : c));

  const copyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const claimCoupon = (id: string) => setCoupons(prev => prev.map(c => c.id === id ? { ...c, claimed: true } : c));

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Rewards & Cashback</h2>
        <p className="text-muted-foreground mt-1">Earn rewards on every payment you make</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3">
        <div className="bg-card border border-border rounded-2xl p-4 text-center">
          <Gift className="w-6 h-6 text-primary mx-auto mb-2" />
          <p className="text-2xl font-bold">{unscratched.length}</p>
          <p className="text-xs text-muted-foreground">Scratch Cards</p>
        </div>
        <div className="bg-card border border-border rounded-2xl p-4 text-center">
          <Zap className="w-6 h-6 text-yellow-600 mx-auto mb-2" />
          <p className="text-2xl font-bold">₹{totalCashback}</p>
          <p className="text-xs text-muted-foreground">Cashback Won</p>
        </div>
        <div className="bg-card border border-border rounded-2xl p-4 text-center">
          <Trophy className="w-6 h-6 text-orange-500 mx-auto mb-2" />
          <p className="text-2xl font-bold">1,240</p>
          <p className="text-xs text-muted-foreground">Total Points</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-muted/50 rounded-xl p-1">
        {([['cards', 'Scratch Cards'], ['coupons', 'Coupons'], ['history', 'History']] as const).map(([id, label]) => (
          <button
            key={id}
            onClick={() => setTab(id)}
            className={cn(
              'flex-1 py-2.5 rounded-lg text-sm font-medium transition-all',
              tab === id ? 'bg-card shadow-sm text-foreground' : 'text-muted-foreground hover:text-foreground'
            )}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Scratch Cards */}
      {tab === 'cards' && (
        <div className="space-y-6">
          {unscratched.length > 0 && (
            <div>
              <h3 className="font-semibold mb-3 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                Unscratched ({unscratched.length})
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {unscratched.map(card => (
                  <ScatchCardComponent key={card.id} card={card} onScratch={onScratch} />
                ))}
              </div>
            </div>
          )}
          {scratched.length > 0 && (
            <div>
              <h3 className="font-semibold mb-3 text-muted-foreground">Already Scratched</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {scratched.map(card => (
                  <ScatchCardComponent key={card.id} card={card} onScratch={onScratch} />
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Coupons */}
      {tab === 'coupons' && (
        <div className="space-y-3">
          {coupons.filter(c => !c.claimed).map(coupon => (
            <div key={coupon.id} className="bg-card border border-border rounded-2xl overflow-hidden">
              <div className="flex">
                <div className="flex-1 p-5">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-2xl">{coupon.icon}</span>
                    <span className="font-bold">{coupon.brand}</span>
                  </div>
                  <p className="text-sm font-medium">{coupon.title}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">Min order ₹{coupon.minOrder} • Expires {coupon.expiry}</p>
                  <div className="mt-3 flex items-center gap-2">
                    <code className="text-xs bg-muted px-2 py-1 rounded font-mono">{coupon.code}</code>
                    <button
                      onClick={() => copyCode(coupon.code)}
                      className="text-xs text-primary hover:underline"
                    >
                      {copiedCode === coupon.code ? '✓ Copied!' : 'Copy'}
                    </button>
                  </div>
                </div>
                <div className="flex flex-col items-center justify-center px-5 border-l border-dashed border-border">
                  <span className={cn('text-lg font-bold px-3 py-1 rounded-lg text-center', coupon.color)}>
                    {coupon.discount}
                  </span>
                  <button
                    onClick={() => claimCoupon(coupon.id)}
                    className="mt-2 text-xs px-3 py-1.5 bg-primary text-primary-foreground rounded-lg font-medium"
                  >
                    Claim
                  </button>
                </div>
              </div>
            </div>
          ))}
          {coupons.filter(c => !c.claimed).length === 0 && (
            <div className="text-center py-12 text-muted-foreground">
              <Tag className="w-12 h-12 mx-auto mb-3 opacity-30" />
              <p>No coupons available right now</p>
              <p className="text-sm mt-1">Complete more payments to earn rewards!</p>
            </div>
          )}
          {coupons.filter(c => c.claimed).length > 0 && (
            <div>
              <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-2">Claimed</h3>
              {coupons.filter(c => c.claimed).map(coupon => (
                <div key={coupon.id} className="bg-card border border-border rounded-xl p-4 flex items-center gap-3 opacity-50">
                  <span className="text-xl">{coupon.icon}</span>
                  <div className="flex-1">
                    <p className="font-medium text-sm">{coupon.brand} — {coupon.discount}</p>
                    <p className="text-xs text-muted-foreground">{coupon.code}</p>
                  </div>
                  <span className="text-xs text-green-600 font-medium">Claimed ✓</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* History */}
      {tab === 'history' && (
        <div className="space-y-3">
          {[
            { title: 'Electricity bill cashback', amount: 25, date: 'Apr 22', type: 'credit' },
            { title: 'Referral bonus credited', amount: 50, date: 'Apr 19', type: 'credit' },
            { title: 'Used for Swiggy order', amount: -20, date: 'Apr 15', type: 'debit' },
            { title: 'Recharge reward', amount: 10, date: 'Apr 10', type: 'credit' },
            { title: 'Festival cashback', amount: 100, date: 'Apr 5', type: 'credit' },
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-3 py-3 border-b border-border last:border-0">
              <div className={cn(
                'w-9 h-9 rounded-full flex items-center justify-center text-sm',
                item.type === 'credit' ? 'bg-green-100 dark:bg-green-950' : 'bg-red-100 dark:bg-red-950'
              )}>
                {item.type === 'credit' ? '↓' : '↑'}
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium">{item.title}</p>
                <p className="text-xs text-muted-foreground">{item.date}</p>
              </div>
              <p className={cn('font-semibold', item.type === 'credit' ? 'text-green-600' : 'text-red-600')}>
                {item.type === 'credit' ? '+' : ''}₹{Math.abs(item.amount)}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
