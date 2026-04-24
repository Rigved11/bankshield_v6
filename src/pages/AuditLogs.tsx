import { useState } from 'react';
import { Search, Download, Shield, AlertTriangle, Info } from 'lucide-react';
import { cn } from '../lib/bankshield-utils';

interface AuditEntry {
  id: string;
  timestamp: string;
  action: string;
  user: string;
  ip: string;
  details: string;
  severity: 'info' | 'warning' | 'critical';
  category: 'auth' | 'transaction' | 'fraud' | 'admin' | 'system';
}

const MOCK_LOGS: AuditEntry[] = [
  { id: 'L001', timestamp: '2026-04-24 14:32:11', action: 'FRAUD_BLOCKED', user: 'system', ip: '103.21.58.12', details: 'Transaction ₹45,000 to win.prize@upi blocked. Risk: 920', severity: 'critical', category: 'fraud' },
  { id: 'L002', timestamp: '2026-04-24 14:28:43', action: 'USER_LOGIN', user: 'rugved@bankshield', ip: '49.204.112.4', details: 'Successful login from Pune, Maharashtra', severity: 'info', category: 'auth' },
  { id: 'L003', timestamp: '2026-04-24 13:55:02', action: 'PAYMENT_SUCCESS', user: 'user@upi', ip: '49.204.112.4', details: 'UPI payment ₹1,840 to MSEDCL completed', severity: 'info', category: 'transaction' },
  { id: 'L004', timestamp: '2026-04-24 13:21:17', action: 'RISK_THRESHOLD_CHANGED', user: 'admin@bankshield', ip: '10.0.1.2', details: 'Critical risk threshold changed from 850 to 800', severity: 'warning', category: 'admin' },
  { id: 'L005', timestamp: '2026-04-24 12:44:55', action: 'FRAUD_FLAGGED', user: 'system', ip: '185.220.101.4', details: 'Transaction ₹15,000 flagged for review. Risk: 640', severity: 'warning', category: 'fraud' },
  { id: 'L006', timestamp: '2026-04-24 11:38:29', action: 'NEW_DEVICE_DETECTED', user: 'user@upi', ip: '122.161.53.8', details: 'Login from new device: Chrome/Windows, Delhi', severity: 'warning', category: 'auth' },
  { id: 'L007', timestamp: '2026-04-24 10:15:04', action: 'PAYMENT_SUCCESS', user: 'user@upi', ip: '49.204.112.4', details: 'Mobile recharge ₹299 to Jio completed', severity: 'info', category: 'transaction' },
  { id: 'L008', timestamp: '2026-04-24 09:02:41', action: 'ML_MODEL_RETRAINED', user: 'system', ip: 'internal', details: 'LightGBM fraud model retrained. New accuracy: 97.2%', severity: 'info', category: 'system' },
  { id: 'L009', timestamp: '2026-04-23 23:11:18', action: 'VELOCITY_ALERT', user: 'system', ip: '182.70.88.45', details: '5 transactions from same IP in 10 minutes. Monitoring.', severity: 'critical', category: 'fraud' },
  { id: 'L010', timestamp: '2026-04-23 18:44:32', action: 'PAYMENT_FAILED', user: 'user@upi', ip: '49.204.112.4', details: 'UPI payment ₹500 failed. Bank timeout.', severity: 'warning', category: 'transaction' },
];

const SEVERITY_STYLES = {
  info: { icon: Info, color: 'text-blue-600', bg: 'bg-blue-50 dark:bg-blue-950', label: 'INFO' },
  warning: { icon: AlertTriangle, color: 'text-amber-600', bg: 'bg-amber-50 dark:bg-amber-950', label: 'WARN' },
  critical: { icon: Shield, color: 'text-red-600', bg: 'bg-red-50 dark:bg-red-950', label: 'CRIT' },
};

export const AuditLogs = () => {
  const [search, setSearch] = useState('');
  const [filterSeverity, setFilterSeverity] = useState<'all' | 'info' | 'warning' | 'critical'>('all');
  const [filterCategory, setFilterCategory] = useState<'all' | AuditEntry['category']>('all');

  const filtered = MOCK_LOGS.filter(log => {
    const matchSearch = !search || log.action.toLowerCase().includes(search.toLowerCase()) || log.details.toLowerCase().includes(search.toLowerCase()) || log.user.toLowerCase().includes(search.toLowerCase());
    const matchSeverity = filterSeverity === 'all' || log.severity === filterSeverity;
    const matchCategory = filterCategory === 'all' || log.category === filterCategory;
    return matchSearch && matchSeverity && matchCategory;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Audit Logs</h2>
          <p className="text-muted-foreground mt-1">Complete audit trail of all system events</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 border border-border rounded-xl text-sm font-medium hover:bg-accent transition-colors">
          <Download className="w-4 h-4" />Export CSV
        </button>
      </div>
      <div className="flex gap-3 flex-wrap">
        <div className="relative flex-1 min-w-48">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search logs…" className="w-full pl-9 pr-4 py-2.5 bg-background border border-input rounded-xl focus:outline-none focus:ring-2 focus:ring-ring text-sm" />
        </div>
        <select value={filterSeverity} onChange={e => setFilterSeverity(e.target.value as any)} className="px-3 py-2.5 bg-background border border-input rounded-xl text-sm focus:outline-none">
          <option value="all">All Severity</option>
          <option value="info">Info</option>
          <option value="warning">Warning</option>
          <option value="critical">Critical</option>
        </select>
        <select value={filterCategory} onChange={e => setFilterCategory(e.target.value as any)} className="px-3 py-2.5 bg-background border border-input rounded-xl text-sm focus:outline-none">
          <option value="all">All Categories</option>
          <option value="auth">Auth</option>
          <option value="transaction">Transaction</option>
          <option value="fraud">Fraud</option>
          <option value="admin">Admin</option>
          <option value="system">System</option>
        </select>
      </div>
      <div className="bg-card border border-border rounded-2xl overflow-hidden">
        <div className="px-5 py-3 bg-muted/30 border-b border-border grid grid-cols-12 gap-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
          <span className="col-span-1">Sev</span>
          <span className="col-span-2">Time</span>
          <span className="col-span-2">Action</span>
          <span className="col-span-2">User</span>
          <span className="col-span-5">Details</span>
        </div>
        <div className="divide-y divide-border">
          {filtered.length === 0 && (
            <div className="py-12 text-center text-muted-foreground">No logs match your filter</div>
          )}
          {filtered.map(log => {
            const style = SEVERITY_STYLES[log.severity];
            const Icon = style.icon;
            return (
              <div key={log.id} className={cn('px-5 py-3 grid grid-cols-12 gap-3 items-center hover:bg-accent/30 transition-colors text-sm', log.severity === 'critical' && 'border-l-2 border-red-500')}>
                <div className="col-span-1">
                  <span className={cn('inline-flex items-center gap-1 text-xs font-bold px-1.5 py-0.5 rounded', style.bg, style.color)}>
                    <Icon className="w-3 h-3" />{style.label}
                  </span>
                </div>
                <div className="col-span-2 font-mono text-xs text-muted-foreground">{log.timestamp.split(' ')[1]}<br/><span className="opacity-60">{log.timestamp.split(' ')[0]}</span></div>
                <div className="col-span-2 font-mono text-xs font-medium truncate">{log.action}</div>
                <div className="col-span-2 text-xs truncate text-muted-foreground">{log.user}</div>
                <div className="col-span-5 text-xs text-muted-foreground">{log.details}</div>
              </div>
            );
          })}
        </div>
      </div>
      <p className="text-xs text-muted-foreground text-center">Showing {filtered.length} of {MOCK_LOGS.length} entries</p>
    </div>
  );
};
