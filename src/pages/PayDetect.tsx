import { useState, useEffect } from 'react';
import { Zap, AlertTriangle, CheckCircle2, Activity } from 'lucide-react';
import { RiskMeter, RiskBadge } from '../components/bankshield/RiskBadge';
import { generateTransaction, cn } from '../lib/bankshield-utils';
import type { Transaction } from '../types/bankshield';

export const PayDetect = () => {
  const [live, setLive] = useState(true);
  const [stream, setStream] = useState<Transaction[]>([]);
  const [stats, setStats] = useState({ total: 0, blocked: 0, flagged: 0, approved: 0 });

  useEffect(() => {
    if (!live) return;
    const id = setInterval(() => {
      const t = generateTransaction();
      setStream(prev => [t, ...prev].slice(0, 20));
      setStats(prev => ({
        total: prev.total + 1,
        blocked: prev.blocked + (t.riskLevel === 'critical' ? 1 : 0),
        flagged: prev.flagged + (t.riskLevel === 'high' ? 1 : 0),
        approved: prev.approved + (t.riskLevel === 'low' || t.riskLevel === 'medium' ? 1 : 0),
      }));
    }, 1200);
    return () => clearInterval(id);
  }, [live]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Pay & Detect</h2>
          <p className="text-muted-foreground mt-1">Live real-time fraud detection stream</p>
        </div>
        <button
          onClick={() => setLive(l => !l)}
          className={cn('flex items-center gap-2 px-4 py-2 rounded-xl font-medium transition-colors', live ? 'bg-red-50 dark:bg-red-950 text-red-700 dark:text-red-400 border border-red-200 dark:border-red-800' : 'bg-green-50 dark:bg-green-950 text-green-700 dark:text-green-400 border border-green-200 dark:border-green-800')}
        >
          {live ? <><div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />Stop Feed</> : <><Activity className="w-4 h-4" />Start Feed</>}
        </button>
      </div>

      {/* Live counters */}
      <div className="grid grid-cols-4 gap-3">
        {[
          { label: 'Total', value: stats.total, color: 'text-foreground', bg: 'bg-card' },
          { label: 'Approved', value: stats.approved, color: 'text-green-600', bg: 'bg-green-50 dark:bg-green-950' },
          { label: 'Flagged', value: stats.flagged, color: 'text-amber-600', bg: 'bg-amber-50 dark:bg-amber-950' },
          { label: 'Blocked', value: stats.blocked, color: 'text-red-600', bg: 'bg-red-50 dark:bg-red-950' },
        ].map(s => (
          <div key={s.label} className={cn('border border-border rounded-2xl p-4 text-center', s.bg)}>
            <p className={cn('text-2xl font-bold', s.color)}>{s.value}</p>
            <p className="text-xs text-muted-foreground mt-0.5">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Live stream */}
      <div className="bg-card border border-border rounded-2xl overflow-hidden">
        <div className="px-5 py-4 border-b border-border flex items-center gap-2">
          {live && <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />}
          <h3 className="font-semibold">{live ? 'Live Transaction Feed' : 'Feed Paused'}</h3>
        </div>
        <div className="divide-y divide-border max-h-[500px] overflow-y-auto">
          {stream.length === 0 && (
            <div className="py-12 text-center text-muted-foreground">
              <Zap className="w-8 h-8 mx-auto mb-2 opacity-30" />
              <p>Start the feed to see live transactions</p>
            </div>
          )}
          {stream.map(t => (
            <div key={t.id} className={cn('flex items-center gap-4 px-5 py-3 animate-fade-in-up', t.riskLevel === 'critical' && 'bg-red-50/50 dark:bg-red-950/20')}>
              <div className={cn('w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0',
                t.riskLevel === 'critical' ? 'bg-red-100 dark:bg-red-950' :
                t.riskLevel === 'high' ? 'bg-amber-100 dark:bg-amber-950' : 'bg-green-100 dark:bg-green-950'
              )}>
                {t.riskLevel === 'critical' ? <AlertTriangle className="w-4 h-4 text-red-600" /> : t.riskLevel === 'high' ? <AlertTriangle className="w-4 h-4 text-amber-600" /> : <CheckCircle2 className="w-4 h-4 text-green-600" />}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{t.from} → {t.to}</p>
                <p className="text-xs text-muted-foreground font-mono">{t.id} · {t.upiApp}</p>
              </div>
              <div className="text-right flex-shrink-0">
                <p className="text-sm font-bold">₹{t.amount.toLocaleString()}</p>
                <RiskBadge level={t.riskLevel} size="sm" />
              </div>
              <div className="w-20 flex-shrink-0">
                <RiskMeter score={t.riskScore} showLabel={false} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
