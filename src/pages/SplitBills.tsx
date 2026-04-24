import { useState } from 'react';
import { Users, Plus, CheckCircle2, Clock, Bell, Calculator } from 'lucide-react';
import { formatINR } from '../lib/bankshield-utils';

interface Participant {
  name: string;
  upiId: string;
  amount: number;
  paid: boolean;
}

interface SplitGroup {
  id: string;
  title: string;
  totalAmount: number;
  paidBy: string;
  participants: Participant[];
  createdAt: Date;
  status: 'pending' | 'settled';
}

const MOCK_SPLITS: SplitGroup[] = [
  {
    id: '1',
    title: 'Dinner at Mainland China 🍱',
    totalAmount: 4200,
    paidBy: 'You',
    createdAt: new Date(Date.now() - 86400000 * 2),
    status: 'pending',
    participants: [
      { name: 'Rahul', upiId: 'rahul@okicici', amount: 1050, paid: true },
      { name: 'Priya', upiId: 'priya@ybl', amount: 1050, paid: false },
      { name: 'Arjun', upiId: 'arjun@paytm', amount: 1050, paid: false },
      { name: 'You', upiId: 'you@upi', amount: 1050, paid: true },
    ],
  },
  {
    id: '2',
    title: 'Goa Trip Expenses 🌊',
    totalAmount: 18500,
    paidBy: 'Rahul',
    createdAt: new Date(Date.now() - 86400000 * 10),
    status: 'settled',
    participants: [
      { name: 'Rahul', upiId: 'rahul@okicici', amount: 4625, paid: true },
      { name: 'You', upiId: 'you@upi', amount: 4625, paid: true },
      { name: 'Priya', upiId: 'priya@ybl', amount: 4625, paid: true },
      { name: 'Arjun', upiId: 'arjun@paytm', amount: 4625, paid: true },
    ],
  },
];

export const SplitBills = () => {
  const [splits, setSplits] = useState(MOCK_SPLITS);
  const [showNew, setShowNew] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newAmount, setNewAmount] = useState('');
  const [newParticipants, setNewParticipants] = useState([
    { name: '', upiId: '' },
    { name: '', upiId: '' },
  ]);

  const markPaid = (splitId: string, participantName: string) => {
    setSplits(prev => prev.map(s => {
      if (s.id !== splitId) return s;
      const updated = s.participants.map(p => p.name === participantName ? { ...p, paid: true } : p);
      const allPaid = updated.every(p => p.paid);
      return { ...s, participants: updated, status: allPaid ? 'settled' : 'pending' };
    }));
  };

  const pendingSplits = splits.filter(s => s.status === 'pending');
  const settledSplits = splits.filter(s => s.status === 'settled');

  const youOwe = pendingSplits.flatMap(s =>
    s.participants.filter(p => p.name === 'You' && !p.paid).map(p => ({ ...p, splitTitle: s.title, splitId: s.id }))
  );
  const owedToYou = pendingSplits
    .filter(s => s.paidBy === 'You')
    .flatMap(s => s.participants.filter(p => p.name !== 'You' && !p.paid).map(p => ({ ...p, splitTitle: s.title, splitId: s.id })));

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Split Payments</h2>
          <p className="text-muted-foreground mt-1">Split bills & track who owes what</p>
        </div>
        <button
          onClick={() => setShowNew(!showNew)}
          className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-xl font-medium hover:bg-primary/90 transition-colors"
        >
          <Plus className="w-4 h-4" />
          New Split
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-red-50 dark:bg-red-950 border border-red-200 dark:border-red-800 rounded-2xl p-4">
          <p className="text-sm text-red-700 dark:text-red-400 font-medium">You Owe</p>
          <p className="text-2xl font-bold text-red-900 dark:text-red-200 mt-1">
            {formatINR(youOwe.reduce((s, p) => s + p.amount, 0))}
          </p>
          <p className="text-xs text-red-600 dark:text-red-400 mt-0.5">{youOwe.length} pending</p>
        </div>
        <div className="bg-green-50 dark:bg-green-950 border border-green-200 dark:border-green-800 rounded-2xl p-4">
          <p className="text-sm text-green-700 dark:text-green-400 font-medium">Owed to You</p>
          <p className="text-2xl font-bold text-green-900 dark:text-green-200 mt-1">
            {formatINR(owedToYou.reduce((s, p) => s + p.amount, 0))}
          </p>
          <p className="text-xs text-green-600 dark:text-green-400 mt-0.5">{owedToYou.length} pending</p>
        </div>
      </div>

      {/* New Split Form */}
      {showNew && (
        <div className="bg-card border border-border rounded-2xl p-5 space-y-4 animate-fade-in-up">
          <div className="flex items-center gap-2 mb-2">
            <Calculator className="w-5 h-5 text-primary" />
            <h3 className="font-semibold">Create New Split</h3>
          </div>
          <input
            value={newTitle}
            onChange={e => setNewTitle(e.target.value)}
            placeholder="What's this for? (e.g. Lunch at Pizza Hut)"
            className="w-full px-4 py-2.5 bg-background border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ring"
          />
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground font-semibold">₹</span>
            <input
              type="number"
              value={newAmount}
              onChange={e => setNewAmount(e.target.value)}
              placeholder="Total amount"
              className="w-full pl-9 pr-4 py-2.5 bg-background border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ring font-semibold"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Participants</label>
            {newParticipants.map((p, i) => (
              <div key={i} className="flex gap-2">
                <input
                  value={p.name}
                  onChange={e => setNewParticipants(prev => prev.map((x, j) => j === i ? { ...x, name: e.target.value } : x))}
                  placeholder="Name"
                  className="flex-1 px-3 py-2 bg-background border border-input rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                />
                <input
                  value={p.upiId}
                  onChange={e => setNewParticipants(prev => prev.map((x, j) => j === i ? { ...x, upiId: e.target.value } : x))}
                  placeholder="UPI ID"
                  className="flex-1 px-3 py-2 bg-background border border-input rounded-lg text-sm font-mono focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </div>
            ))}
            <button
              onClick={() => setNewParticipants(p => [...p, { name: '', upiId: '' }])}
              className="text-sm text-primary hover:underline flex items-center gap-1"
            >
              <Plus className="w-3.5 h-3.5" />Add person
            </button>
          </div>
          {newAmount && newParticipants.filter(p => p.name).length > 0 && (
            <div className="bg-muted/30 rounded-lg p-3 text-sm">
              Split: <span className="font-semibold">₹{Math.round(parseFloat(newAmount) / (newParticipants.filter(p => p.name).length + 1)).toLocaleString()}</span> each ({newParticipants.filter(p => p.name).length + 1} people)
            </div>
          )}
          <div className="flex gap-3">
            <button
              onClick={() => setShowNew(false)}
              className="flex-1 py-2.5 border border-border rounded-xl font-medium hover:bg-accent transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={() => {
                if (!newTitle || !newAmount) return;
                const total = parseFloat(newAmount);
                const count = newParticipants.filter(p => p.name).length + 1;
                const perPerson = Math.round(total / count);
                const newSplit: SplitGroup = {
                  id: Date.now().toString(),
                  title: newTitle,
                  totalAmount: total,
                  paidBy: 'You',
                  createdAt: new Date(),
                  status: 'pending',
                  participants: [
                    { name: 'You', upiId: 'you@upi', amount: perPerson, paid: true },
                    ...newParticipants.filter(p => p.name).map(p => ({ ...p, amount: perPerson, paid: false })),
                  ],
                };
                setSplits(prev => [newSplit, ...prev]);
                setShowNew(false);
                setNewTitle('');
                setNewAmount('');
                setNewParticipants([{ name: '', upiId: '' }, { name: '', upiId: '' }]);
              }}
              className="flex-1 py-2.5 bg-primary text-primary-foreground rounded-xl font-medium hover:bg-primary/90 transition-colors"
            >
              Create Split
            </button>
          </div>
        </div>
      )}

      {/* Pending splits */}
      {pendingSplits.length > 0 && (
        <div className="space-y-4">
          <h3 className="font-semibold flex items-center gap-2">
            <Clock className="w-4 h-4 text-amber-600" /> Active Splits
          </h3>
          {pendingSplits.map(split => {
            const pending = split.participants.filter(p => !p.paid && p.name !== 'You');
            const pendingAmount = pending.reduce((s, p) => s + p.amount, 0);
            return (
              <div key={split.id} className="bg-card border border-border rounded-2xl overflow-hidden">
                <div className="p-5 border-b border-border">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="font-semibold">{split.title}</p>
                      <p className="text-sm text-muted-foreground mt-0.5">
                        {formatINR(split.totalAmount)} total • Paid by {split.paidBy}
                      </p>
                    </div>
                    <div className="text-right">
                      {pendingAmount > 0 && (
                        <p className="text-sm font-semibold text-amber-600">{formatINR(pendingAmount)} pending</p>
                      )}
                    </div>
                  </div>
                </div>
                <div className="divide-y divide-border">
                  {split.participants.map(p => (
                    <div key={p.name} className="px-5 py-3 flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-sm font-bold text-primary">
                        {p.name[0]}
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium">{p.name === 'You' ? 'You (paid)' : p.name}</p>
                        <p className="text-xs font-mono text-muted-foreground">{p.upiId}</p>
                      </div>
                      <p className="text-sm font-semibold">{formatINR(p.amount)}</p>
                      {p.paid ? (
                        <CheckCircle2 className="w-5 h-5 text-green-600" />
                      ) : split.paidBy === 'You' ? (
                        <button
                          onClick={() => markPaid(split.id, p.name)}
                          className="flex items-center gap-1 text-xs px-2.5 py-1 bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-400 rounded-lg hover:bg-amber-200 transition-colors"
                        >
                          <Bell className="w-3 h-3" /> Remind
                        </button>
                      ) : (
                        <button
                          onClick={() => markPaid(split.id, p.name)}
                          className="text-xs px-2.5 py-1 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors"
                        >
                          Pay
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

      {/* Settled */}
      {settledSplits.length > 0 && (
        <div className="space-y-3">
          <h3 className="font-semibold text-muted-foreground flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-green-600" /> Settled
          </h3>
          {settledSplits.map(split => (
            <div key={split.id} className="bg-card border border-border rounded-2xl p-4 flex items-center gap-3 opacity-70">
              <Users className="w-5 h-5 text-muted-foreground" />
              <div className="flex-1">
                <p className="font-medium">{split.title}</p>
                <p className="text-sm text-muted-foreground">{split.participants.length} people • {formatINR(split.totalAmount)}</p>
              </div>
              <CheckCircle2 className="w-5 h-5 text-green-600" />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
