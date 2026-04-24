import { useState } from 'react';
import { CreditCard, Ticket, Star, Plus, Eye, EyeOff, Zap, Gift } from 'lucide-react';
import { cn } from '../lib/bankshield-utils';

type WalletTab = 'cards' | 'tickets' | 'loyalty';

interface StoredCard {
  id: string;
  type: 'credit' | 'debit';
  bank: string;
  last4: string;
  expiry: string;
  network: 'visa' | 'mastercard' | 'rupay';
  color: string;
  isDefault: boolean;
}

interface StoredTicket {
  id: string;
  type: 'train' | 'flight' | 'movie' | 'bus';
  title: string;
  date: string;
  seat: string;
  pnr: string;
  icon: string;
  status: 'upcoming' | 'past';
}

interface LoyaltyCard {
  id: string;
  brand: string;
  points: number;
  tier: string;
  icon: string;
  expiryDate: string;
  color: string;
}

const MOCK_CARDS: StoredCard[] = [
  { id: '1', type: 'debit', bank: 'HDFC Bank', last4: '4521', expiry: '09/27', network: 'visa', color: 'from-blue-600 to-blue-800', isDefault: true },
  { id: '2', type: 'credit', bank: 'ICICI Bank', last4: '8832', expiry: '12/26', network: 'mastercard', color: 'from-slate-700 to-slate-900', isDefault: false },
  { id: '3', type: 'debit', bank: 'SBI', last4: '2234', expiry: '05/28', network: 'rupay', color: 'from-green-600 to-green-800', isDefault: false },
];

const MOCK_TICKETS: StoredTicket[] = [
  { id: '1', type: 'train', title: 'Pune → Mumbai CSMT', date: 'Apr 26, 2026 | 06:45 AM', seat: 'S4-42', pnr: 'PNR8745321', icon: '🚂', status: 'upcoming' },
  { id: '2', type: 'movie', title: 'Avengers – PVR Cinemas', date: 'Apr 24, 2026 | 7:00 PM', seat: 'F-12, F-13', pnr: 'BKG892341', icon: '🎬', status: 'upcoming' },
  { id: '3', type: 'flight', title: 'BOM → DEL | Air India', date: 'Apr 18, 2026 | Done', seat: '22A', pnr: 'AI2831', icon: '✈️', status: 'past' },
];

const MOCK_LOYALTY: LoyaltyCard[] = [
  { id: '1', brand: 'Swiggy One', points: 4280, tier: 'Gold', icon: '🟠', expiryDate: 'Dec 2026', color: 'from-orange-500 to-red-500' },
  { id: '2', brand: 'MakeMyTrip', points: 12450, tier: 'Silver', icon: '🔵', expiryDate: 'Jun 2026', color: 'from-blue-500 to-indigo-500' },
  { id: '3', brand: 'Myntra Insider', points: 850, tier: 'Pink', icon: '🩷', expiryDate: 'Mar 2027', color: 'from-pink-500 to-rose-500' },
];

const NetworkLogo = ({ network }: { network: StoredCard['network'] }) => {
  if (network === 'visa') return <span className="text-white font-bold italic text-lg tracking-wider">VISA</span>;
  if (network === 'mastercard') return <span className="text-white text-2xl">⊕</span>;
  return <span className="text-white text-xs font-bold bg-white/20 px-2 py-0.5 rounded">RuPay</span>;
};

export const Wallet = () => {
  const [tab, setTab] = useState<WalletTab>('cards');
  const [showNumbers, setShowNumbers] = useState(false);
  const [cards, setCards] = useState(MOCK_CARDS);

  const tabs = [
    { id: 'cards' as WalletTab, label: 'Cards', icon: CreditCard },
    { id: 'tickets' as WalletTab, label: 'Tickets', icon: Ticket },
    { id: 'loyalty' as WalletTab, label: 'Loyalty', icon: Star },
  ];

  const setDefault = (id: string) => {
    setCards(cards.map(c => ({ ...c, isDefault: c.id === id })));
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Digital Wallet</h2>
          <p className="text-muted-foreground mt-1">Your cards, tickets & loyalty in one place</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-xl font-medium hover:bg-primary/90 transition-colors">
          <Plus className="w-4 h-4" />
          Add New
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-muted/50 rounded-xl p-1">
        {tabs.map(t => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={cn(
              'flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg text-sm font-medium transition-all',
              tab === t.id ? 'bg-card shadow-sm text-foreground' : 'text-muted-foreground hover:text-foreground'
            )}
          >
            <t.icon className="w-4 h-4" />
            {t.label}
          </button>
        ))}
      </div>

      {/* Cards Tab */}
      {tab === 'cards' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">{cards.length} cards linked</p>
            <button
              onClick={() => setShowNumbers(!showNumbers)}
              className="flex items-center gap-1.5 text-sm text-primary hover:underline"
            >
              {showNumbers ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              {showNumbers ? 'Hide' : 'Show'} numbers
            </button>
          </div>
          <div className="space-y-4">
            {cards.map(card => (
              <div key={card.id} className="relative group">
                {/* Card visual */}
                <div className={cn(
                  'bg-gradient-to-br rounded-2xl p-6 text-white shadow-lg relative overflow-hidden',
                  card.color
                )}>
                  {/* Decorative circles */}
                  <div className="absolute -right-8 -top-8 w-40 h-40 rounded-full bg-white/10" />
                  <div className="absolute -right-4 top-8 w-24 h-24 rounded-full bg-white/10" />

                  <div className="relative z-10">
                    <div className="flex items-start justify-between mb-8">
                      <div>
                        <p className="text-xs text-white/70 uppercase tracking-wider">{card.bank}</p>
                        <p className="text-sm font-medium capitalize mt-0.5">{card.type} Card</p>
                      </div>
                      <div className="flex items-center gap-2">
                        {card.isDefault && (
                          <span className="text-xs bg-white/20 px-2 py-0.5 rounded-full">Default</span>
                        )}
                        <Zap className="w-5 h-5 text-white/80" />
                      </div>
                    </div>
                    <div className="font-mono text-xl tracking-[0.2em] mb-4">
                      {showNumbers ? `5412 8821 3344 ${card.last4}` : `•••• •••• •••• ${card.last4}`}
                    </div>
                    <div className="flex items-end justify-between">
                      <div>
                        <p className="text-xs text-white/60">VALID THRU</p>
                        <p className="text-sm font-medium">{card.expiry}</p>
                      </div>
                      <NetworkLogo network={card.network} />
                    </div>
                  </div>
                </div>
                {/* Actions */}
                <div className="flex gap-2 mt-2">
                  {!card.isDefault && (
                    <button
                      onClick={() => setDefault(card.id)}
                      className="flex-1 text-xs py-1.5 border border-border rounded-lg hover:bg-accent transition-colors text-center"
                    >
                      Set as Default
                    </button>
                  )}
                  <button className="flex-1 text-xs py-1.5 border border-border rounded-lg hover:bg-accent transition-colors text-destructive text-center">
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full py-4 border-2 border-dashed border-border rounded-2xl text-muted-foreground hover:border-primary hover:text-primary transition-colors flex items-center justify-center gap-2">
            <Plus className="w-5 h-5" />
            Link a new card
          </button>
        </div>
      )}

      {/* Tickets Tab */}
      {tab === 'tickets' && (
        <div className="space-y-4">
          {['upcoming', 'past'].map(status => {
            const filtered = MOCK_TICKETS.filter(t => t.status === status);
            if (!filtered.length) return null;
            return (
              <div key={status}>
                <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3 capitalize">{status}</h3>
                <div className="space-y-3">
                  {filtered.map(ticket => (
                    <div key={ticket.id} className={cn(
                      'bg-card border border-border rounded-2xl p-5 flex items-center gap-4',
                      ticket.status === 'past' && 'opacity-60'
                    )}>
                      <div className="text-4xl">{ticket.icon}</div>
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold truncate">{ticket.title}</p>
                        <p className="text-sm text-muted-foreground">{ticket.date}</p>
                        <div className="flex items-center gap-3 mt-1">
                          <span className="text-xs bg-secondary px-2 py-0.5 rounded-full">{ticket.seat}</span>
                          <span className="text-xs font-mono text-muted-foreground">{ticket.pnr}</span>
                        </div>
                      </div>
                      {ticket.status === 'upcoming' && (
                        <button className="px-3 py-1.5 text-xs bg-primary text-primary-foreground rounded-lg font-medium">
                          View
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Loyalty Tab */}
      {tab === 'loyalty' && (
        <div className="space-y-4">
          {MOCK_LOYALTY.map(card => (
            <div key={card.id} className={cn('bg-gradient-to-r rounded-2xl p-5 text-white shadow-md', card.color)}>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{card.icon}</span>
                  <div>
                    <p className="font-bold">{card.brand}</p>
                    <p className="text-xs text-white/70">{card.tier} Member</p>
                  </div>
                </div>
                <Gift className="w-5 h-5 text-white/70" />
              </div>
              <div className="bg-white/20 rounded-xl p-3 flex items-center justify-between">
                <div>
                  <p className="text-xs text-white/70">Points Balance</p>
                  <p className="text-2xl font-bold">{card.points.toLocaleString()}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-white/70">Expires</p>
                  <p className="text-sm font-medium">{card.expiryDate}</p>
                </div>
              </div>
            </div>
          ))}
          <button className="w-full py-4 border-2 border-dashed border-border rounded-2xl text-muted-foreground hover:border-primary hover:text-primary transition-colors flex items-center justify-center gap-2">
            <Plus className="w-5 h-5" />
            Add loyalty card
          </button>
        </div>
      )}
    </div>
  );
};
