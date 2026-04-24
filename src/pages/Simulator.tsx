import { useState } from 'react';
import { Play, RefreshCw, AlertTriangle, CheckCircle2, XCircle, Zap } from 'lucide-react';
import { RiskMeter } from '../components/bankshield/RiskBadge';
import { generateFraudFlags, cn } from '../lib/bankshield-utils';
import { INDIA_STATES } from '../lib/constants';

interface SimResult {
  riskScore: number;
  flags: { type: string; severity: string; description: string }[];
  decision: 'approved' | 'flagged' | 'blocked';
  processingTime: number;
  fraudType?: string;
}

const SCENARIO_PRESETS = [
  { label: 'Legit Payment', vpa: 'merchant@okaxis', amount: 500 },
  { label: 'High Amount', vpa: 'unknown@paytm', amount: 95000 },
  { label: 'Suspicious VPA', vpa: 'win.prize2026@upi', amount: 1 },
  { label: 'Velocity Attack', vpa: 'bot@ybl', amount: 999 },
  { label: 'Night Transfer', vpa: 'newuser@okicici', amount: 15000 },
];

export const Simulator = () => {
  const [vpa, setVpa] = useState('');
  const [amount, setAmount] = useState('');
  const [location, setLocation] = useState('Maharashtra');
  const [timeOfDay, setTimeOfDay] = useState('afternoon');
  const [newDevice, setNewDevice] = useState(false);
  const [rapidVelocity, setRapidVelocity] = useState(false);
  const [running, setRunning] = useState(false);
  const [result, setResult] = useState<SimResult | null>(null);

  const runSimulation = () => {
    if (!vpa || !amount) return;
    setRunning(true);
    setResult(null);
    setTimeout(() => {
      let score = 100;
      const amtNum = parseFloat(amount);
      if (amtNum > 50000) score += 300;
      else if (amtNum > 10000) score += 150;
      if (newDevice) score += 200;
      if (rapidVelocity) score += 250;
      if (timeOfDay === 'night') score += 150;
      if (vpa.includes('prize') || vpa.includes('win') || vpa.includes('lottery')) score += 400;
      if (vpa.includes('bot') || vpa.includes('auto')) score += 300;
      if (/^[a-z0-9]{15,}@/.test(vpa)) score += 100;
      score = Math.min(score + Math.floor(Math.random() * 50), 1000);
      const decision: SimResult['decision'] = score >= 800 ? 'blocked' : score >= 500 ? 'flagged' : 'approved';
      setResult({ riskScore: score, flags: generateFraudFlags(score), decision, processingTime: 120 + Math.floor(Math.random() * 80), fraudType: score > 800 ? 'Potential Phishing/Scam' : score > 500 ? 'Unusual Pattern' : undefined });
      setRunning(false);
    }, 1800);
  };

  const DECISION_STYLES = {
    approved: { bg: 'bg-green-50 dark:bg-green-950', border: 'border-green-200 dark:border-green-800', icon: CheckCircle2, color: 'text-green-600', label: 'APPROVED' },
    flagged: { bg: 'bg-amber-50 dark:bg-amber-950', border: 'border-amber-200 dark:border-amber-800', icon: AlertTriangle, color: 'text-amber-600', label: 'FLAGGED FOR REVIEW' },
    blocked: { bg: 'bg-red-50 dark:bg-red-950', border: 'border-red-200 dark:border-red-800', icon: XCircle, color: 'text-red-600', label: 'BLOCKED' },
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">UPI Fraud Simulator</h2>
        <p className="text-muted-foreground mt-1">Test BankShield AI with custom transaction scenarios</p>
      </div>
      <div className="flex gap-2 flex-wrap">
        {SCENARIO_PRESETS.map(p => (
          <button key={p.label} onClick={() => { setVpa(p.vpa); setAmount(p.amount.toString()); setResult(null); }} className="px-3 py-1.5 text-xs border border-border rounded-lg hover:bg-accent hover:border-primary transition-colors font-medium">{p.label}</button>
        ))}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-card border border-border rounded-2xl p-6 space-y-4">
          <h3 className="font-semibold flex items-center gap-2"><Zap className="w-5 h-5 text-primary" />Transaction Parameters</h3>
          <div>
            <label className="text-sm font-medium mb-1.5 block">Receiver UPI ID</label>
            <input value={vpa} onChange={e => setVpa(e.target.value)} placeholder="receiver@upi" className="w-full px-4 py-2.5 bg-background border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ring font-mono text-sm" />
          </div>
          <div>
            <label className="text-sm font-medium mb-1.5 block">Amount (₹)</label>
            <input type="number" value={amount} onChange={e => setAmount(e.target.value)} placeholder="0" className="w-full px-4 py-2.5 bg-background border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ring text-lg font-semibold" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-sm font-medium mb-1.5 block">Location</label>
              <select value={location} onChange={e => setLocation(e.target.value)} className="w-full px-3 py-2.5 bg-background border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ring text-sm">
                {INDIA_STATES.map(s => <option key={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="text-sm font-medium mb-1.5 block">Time of Day</label>
              <select value={timeOfDay} onChange={e => setTimeOfDay(e.target.value)} className="w-full px-3 py-2.5 bg-background border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-ring text-sm">
                <option value="morning">Morning (6–12)</option>
                <option value="afternoon">Afternoon (12–6)</option>
                <option value="evening">Evening (6–10)</option>
                <option value="night">Night (10–6)</option>
              </select>
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium block">Risk Factors</label>
            <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={newDevice} onChange={e => setNewDevice(e.target.checked)} className="rounded" /><span className="text-sm">New / Unrecognized Device</span></label>
            <label className="flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={rapidVelocity} onChange={e => setRapidVelocity(e.target.checked)} className="rounded" /><span className="text-sm">High Transaction Velocity</span></label>
          </div>
          <button onClick={runSimulation} disabled={!vpa || !amount || running} className="w-full flex items-center justify-center gap-2 py-3 bg-primary text-primary-foreground rounded-xl font-semibold hover:bg-primary/90 disabled:opacity-50 transition-colors">
            {running ? <><RefreshCw className="w-5 h-5 animate-spin" />Analyzing…</> : <><Play className="w-5 h-5" />Run Fraud Analysis</>}
          </button>
        </div>
        <div className="space-y-4">
          {!result && !running && <div className="bg-muted/30 border border-dashed border-border rounded-2xl p-12 text-center"><Zap className="w-12 h-12 text-muted-foreground/30 mx-auto mb-3" /><p className="text-muted-foreground">Run a simulation to see results</p></div>}
          {running && <div className="bg-card border border-border rounded-2xl p-12 text-center"><div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" /><p className="font-semibold">AI analyzing transaction…</p><p className="text-sm text-muted-foreground mt-1">Checking 47 fraud indicators</p></div>}
          {result && !running && (() => {
            const style = DECISION_STYLES[result.decision];
            const Icon = style.icon;
            return (
              <div className="space-y-4 animate-fade-in-up">
                <div className={cn('border rounded-2xl p-5 flex items-center gap-4', style.bg, style.border)}>
                  <Icon className={cn('w-10 h-10', style.color)} />
                  <div>
                    <p className={cn('text-xl font-bold', style.color)}>{style.label}</p>
                    {result.fraudType && <p className="text-sm text-muted-foreground mt-0.5">{result.fraudType}</p>}
                    <p className="text-xs text-muted-foreground mt-1">Processed in {result.processingTime}ms</p>
                  </div>
                </div>
                <div className="bg-card border border-border rounded-2xl p-5"><RiskMeter score={result.riskScore} /></div>
                {result.flags.length > 0 && (
                  <div className="bg-card border border-border rounded-2xl p-5 space-y-3">
                    <h4 className="font-semibold">Fraud Indicators Detected</h4>
                    {result.flags.map((flag, i) => (
                      <div key={i} className="flex items-start gap-2">
                        <AlertTriangle className={cn('w-4 h-4 flex-shrink-0 mt-0.5', flag.severity === 'high' ? 'text-red-600' : flag.severity === 'medium' ? 'text-amber-600' : 'text-yellow-600')} />
                        <div><p className="text-sm font-medium">{flag.type}</p><p className="text-xs text-muted-foreground">{flag.description}</p></div>
                      </div>
                    ))}
                  </div>
                )}
                {result.flags.length === 0 && <div className="bg-green-50 dark:bg-green-950 border border-green-200 dark:border-green-800 rounded-2xl p-4 flex items-center gap-3"><CheckCircle2 className="w-5 h-5 text-green-600" /><p className="text-sm text-green-700 dark:text-green-400">No fraud indicators detected.</p></div>}
              </div>
            );
          })()}
        </div>
      </div>
    </div>
  );
};
