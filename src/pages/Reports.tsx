import { useState } from 'react';
import { Download, FileText, BarChart3, TrendingUp, Check } from 'lucide-react';
import { cn, formatLargeNumber } from '../lib/bankshield-utils';
import { generateTransactions, calculateMetrics } from '../lib/bankshield-utils';

const txns = generateTransactions(100);
const metrics = calculateMetrics(txns);

const REPORT_TEMPLATES = [
  { id: 'daily', title: 'Daily Summary', description: 'Transactions, fraud detections, and alerts for today', icon: '📅', format: 'PDF' },
  { id: 'weekly', title: 'Weekly Fraud Report', description: 'Fraud patterns, risk trends, and blocked transactions', icon: '📊', format: 'PDF + CSV' },
  { id: 'monthly', title: 'Monthly Analytics', description: 'Full spend analysis, top merchants, category breakdown', icon: '📈', format: 'PDF' },
  { id: 'audit', title: 'Compliance Audit', description: 'RBI compliance report with complete audit trail', icon: '🏛️', format: 'PDF' },
  { id: 'custom', title: 'Custom Report', description: 'Build your own report with selected metrics', icon: '⚙️', format: 'PDF / CSV' },
];

export const Reports = () => {
  const [generating, setGenerating] = useState<string | null>(null);
  const [generated, setGenerated] = useState<Set<string>>(new Set());
  const [dateRange, setDateRange] = useState('last7');

  const generate = (id: string) => {
    setGenerating(id);
    setTimeout(() => {
      setGenerating(null);
      setGenerated(prev => new Set([...prev, id]));
    }, 2000);
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Reports</h2>
        <p className="text-muted-foreground mt-1">Generate and download fraud detection reports</p>
      </div>

      {/* Quick stats for report period */}
      <div className="bg-card border border-border rounded-2xl p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold">Period Summary</h3>
          <select value={dateRange} onChange={e => setDateRange(e.target.value)} className="px-3 py-1.5 bg-background border border-input rounded-lg text-sm">
            <option value="today">Today</option>
            <option value="last7">Last 7 days</option>
            <option value="last30">Last 30 days</option>
            <option value="custom">Custom range</option>
          </select>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Total Transactions', value: metrics.totalTransactions.toLocaleString(), icon: BarChart3, color: 'text-blue-600' },
            { label: 'Fraud Detected', value: metrics.fraudDetected.toString(), icon: TrendingUp, color: 'text-red-600' },
            { label: 'Amount Protected', value: formatLargeNumber(metrics.amountProtected), icon: FileText, color: 'text-green-600' },
            { label: 'Success Rate', value: `${metrics.successRate.toFixed(1)}%`, icon: Check, color: 'text-purple-600' },
          ].map(stat => (
            <div key={stat.label} className="text-center p-3 bg-muted/30 rounded-xl">
              <stat.icon className={cn('w-5 h-5 mx-auto mb-1', stat.color)} />
              <p className="text-lg font-bold">{stat.value}</p>
              <p className="text-xs text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Report templates */}
      <div className="space-y-3">
        <h3 className="font-semibold">Available Reports</h3>
        {REPORT_TEMPLATES.map(tmpl => (
          <div key={tmpl.id} className="bg-card border border-border rounded-2xl p-5 flex items-center gap-4">
            <span className="text-3xl">{tmpl.icon}</span>
            <div className="flex-1">
              <p className="font-semibold">{tmpl.title}</p>
              <p className="text-sm text-muted-foreground mt-0.5">{tmpl.description}</p>
              <span className="text-xs bg-secondary px-2 py-0.5 rounded-full mt-1 inline-block">{tmpl.format}</span>
            </div>
            <button
              onClick={() => generate(tmpl.id)}
              disabled={!!generating}
              className={cn(
                'flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-colors',
                generated.has(tmpl.id)
                  ? 'bg-green-50 dark:bg-green-950 text-green-700 dark:text-green-400 border border-green-200 dark:border-green-800'
                  : 'bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50'
              )}
            >
              {generating === tmpl.id ? (
                <><div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />Generating…</>
              ) : generated.has(tmpl.id) ? (
                <><Check className="w-4 h-4" />Download</>
              ) : (
                <><Download className="w-4 h-4" />Generate</>
              )}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
