import { useState } from 'react';
import { Building2, CheckCircle2, XCircle, Clock, AlertTriangle, Eye } from 'lucide-react';
import { generateTransactions, formatINR, cn } from '../lib/bankshield-utils';
import { RiskBadge } from '../components/bankshield/RiskBadge';

const pendingTxns = generateTransactions(12).filter(t => t.riskLevel === 'high' || t.riskLevel === 'critical').slice(0, 8);

export const BankInterface = () => {
  const [decisions, setDecisions] = useState<Record<string, 'approved' | 'blocked'>>({});
  const [selected, setSelected] = useState<string | null>(null);

  const decide = (id: string, action: 'approved' | 'blocked') => {
    setDecisions(prev => ({ ...prev, [id]: action }));
    if (selected === id) setSelected(null);
  };

  const pending = pendingTxns.filter(t => !decisions[t.id]);
  //const reviewed = pendingTxns.filter(t => decisions[t.id]);
  const selectedTxn = pendingTxns.find(t => t.id === selected);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Bank Interface</h2>
        <p className="text-muted-foreground mt-1">Review and approve/block flagged transactions</p>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="bg-amber-50 dark:bg-amber-950 border border-amber-200 dark:border-amber-800 rounded-2xl p-4 text-center">
          <Clock className="w-6 h-6 text-amber-600 mx-auto mb-1" />
          <p className="text-2xl font-bold">{pending.length}</p>
          <p className="text-sm text-amber-700 dark:text-amber-400">Awaiting Review</p>
        </div>
        <div className="bg-green-50 dark:bg-green-950 border border-green-200 dark:border-green-800 rounded-2xl p-4 text-center">
          <CheckCircle2 className="w-6 h-6 text-green-600 mx-auto mb-1" />
          <p className="text-2xl font-bold">{Object.values(decisions).filter(d => d === 'approved').length}</p>
          <p className="text-sm text-green-700 dark:text-green-400">Approved</p>
        </div>
        <div className="bg-red-50 dark:bg-red-950 border border-red-200 dark:border-red-800 rounded-2xl p-4 text-center">
          <XCircle className="w-6 h-6 text-red-600 mx-auto mb-1" />
          <p className="text-2xl font-bold">{Object.values(decisions).filter(d => d === 'blocked').length}</p>
          <p className="text-sm text-red-700 dark:text-red-400">Blocked</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-3">
          <h3 className="font-semibold flex items-center gap-2"><AlertTriangle className="w-4 h-4 text-amber-600" />Pending Review ({pending.length})</h3>
          {pending.length === 0 && <div className="bg-green-50 dark:bg-green-950 border border-green-200 dark:border-green-800 rounded-2xl p-8 text-center"><CheckCircle2 className="w-10 h-10 text-green-600 mx-auto mb-2" /><p className="font-medium text-green-700 dark:text-green-400">All transactions reviewed!</p></div>}
          {pending.map(t => (
            <div key={t.id} className={cn('bg-card border rounded-2xl p-4 cursor-pointer transition-all', selected === t.id ? 'border-primary ring-1 ring-primary' : 'border-border hover:border-primary/50')} onClick={() => setSelected(selected === t.id ? null : t.id)}>
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono text-xs text-muted-foreground">{t.id}</span>
                <RiskBadge level={t.riskLevel} score={t.riskScore} />
              </div>
              <div className="text-sm mb-1"><span className="font-medium">{t.from}</span> → <span className="font-medium">{t.to}</span></div>
              <div className="flex items-center justify-between mt-3">
                <span className="font-bold text-lg">{formatINR(t.amount)}</span>
                <div className="flex gap-2">
                  <button onClick={e => { e.stopPropagation(); decide(t.id, 'blocked'); }} className="px-3 py-1.5 text-xs bg-red-50 dark:bg-red-950 text-red-700 dark:text-red-400 border border-red-200 dark:border-red-800 rounded-lg hover:bg-red-100 font-medium transition-colors">Block</button>
                  <button onClick={e => { e.stopPropagation(); decide(t.id, 'approved'); }} className="px-3 py-1.5 text-xs bg-green-50 dark:bg-green-950 text-green-700 dark:text-green-400 border border-green-200 dark:border-green-800 rounded-lg hover:bg-green-100 font-medium transition-colors">Approve</button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div>
          {selectedTxn ? (
            <div className="bg-card border border-border rounded-2xl p-5 space-y-4 sticky top-24">
              <h3 className="font-semibold flex items-center gap-2"><Eye className="w-4 h-4" />Transaction Detail</h3>
              <div className="space-y-2 text-sm">
                {[
                  ['ID', selectedTxn.id],
                  ['From', selectedTxn.from],
                  ['To', selectedTxn.to],
                  ['Amount', formatINR(selectedTxn.amount)],
                  ['Risk Score', `${selectedTxn.riskScore}/1000`],
                  ['App', selectedTxn.upiApp],
                  ['Location', selectedTxn.location || 'Unknown'],
                  ['Device', selectedTxn.deviceId || 'Unknown'],
                ].map(([k, v]) => (
                  <div key={k} className="flex justify-between py-1.5 border-b border-border last:border-0">
                    <span className="text-muted-foreground">{k}</span>
                    <span className="font-medium font-mono text-xs">{v}</span>
                  </div>
                ))}
              </div>
              {selectedTxn.fraudFlags.length > 0 && (
                <div>
                  <p className="text-sm font-semibold mb-2">Fraud Flags</p>
                  {selectedTxn.fraudFlags.map((f, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-950 rounded-lg px-3 py-1.5 mb-1">
                      <AlertTriangle className="w-3 h-3" />{f.type}
                    </div>
                  ))}
                </div>
              )}
              <div className="flex gap-2">
                <button onClick={() => decide(selectedTxn.id, 'blocked')} className="flex-1 py-2.5 bg-red-50 dark:bg-red-950 text-red-700 border border-red-200 rounded-xl font-semibold text-sm hover:bg-red-100 transition-colors">Block Transaction</button>
                <button onClick={() => decide(selectedTxn.id, 'approved')} className="flex-1 py-2.5 bg-green-50 dark:bg-green-950 text-green-700 border border-green-200 rounded-xl font-semibold text-sm hover:bg-green-100 transition-colors">Approve</button>
              </div>
            </div>
          ) : (
            <div className="bg-muted/30 border border-dashed border-border rounded-2xl p-12 text-center">
              <Building2 className="w-10 h-10 text-muted-foreground/30 mx-auto mb-3" />
              <p className="text-muted-foreground">Select a transaction to review details</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
