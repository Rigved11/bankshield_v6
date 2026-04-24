import { useState, useEffect } from 'react';
import { TrendingUp, AlertTriangle, Shield, DollarSign, Activity, Bell } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { generateTransactions, calculateMetrics, formatINR, formatLargeNumber } from '../lib/bankshield-utils';
import { RiskBadge } from '../components/bankshield/RiskBadge';
import { WhatsAppShare } from '../components/bankshield/WhatsAppShare';
import type { Transaction, DashboardMetrics } from '../types/bankshield';

export const AdminOverview = () => {
  const { t } = useTranslation();
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [metrics, setMetrics] = useState<DashboardMetrics | null>(null);

  useEffect(() => {
    const txns = generateTransactions(50);
    setTransactions(txns);
    setMetrics(calculateMetrics(txns));
  }, []);

  if (!metrics) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground">{t('common.loading')}</p>
        </div>
      </div>
    );
  }

  const cards = [
    {
      icon: Activity,
      label: t('dashboard.totalTransactions'),
      value: metrics.totalTransactions.toLocaleString(),
      change: '+12.3%',
      positive: true,
      color: 'text-blue-600 bg-blue-50 dark:bg-blue-950',
    },
    {
      icon: AlertTriangle,
      label: t('dashboard.fraudDetected'),
      value: metrics.fraudDetected.toString(),
      change: '-8.1%',
      positive: true,
      color: 'text-red-600 bg-red-50 dark:bg-red-950',
    },
    {
      icon: DollarSign,
      label: t('dashboard.amountProtected'),
      value: formatLargeNumber(metrics.amountProtected),
      change: '+24.5%',
      positive: true,
      color: 'text-green-600 bg-green-50 dark:bg-green-950',
    },
    {
      icon: Shield,
      label: t('dashboard.successRate'),
      value: `${metrics.successRate.toFixed(1)}%`,
      change: '+3.2%',
      positive: true,
      color: 'text-purple-600 bg-purple-50 dark:bg-purple-950',
    },
    {
      icon: Bell,
      label: t('dashboard.activeAlerts'),
      value: metrics.activeAlerts.toString(),
      change: '-15.6%',
      positive: true,
      color: 'text-orange-600 bg-orange-50 dark:bg-orange-950',
    },
    {
      icon: TrendingUp,
      label: t('dashboard.avgRiskScore'),
      value: `${metrics.avgRiskScore}/1000`,
      change: '-5.4%',
      positive: true,
      color: 'text-indigo-600 bg-indigo-50 dark:bg-indigo-950',
    },
  ];

  const recentTransactions = transactions.slice(0, 10);

  return (
    <div className="space-y-8">
      {/* Title */}
      <div>
        <h2 className="text-3xl font-bold tracking-tight">{t('dashboard.title')}</h2>
        <p className="text-muted-foreground mt-1">{t('dashboard.subtitle')}</p>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {cards.map((card, idx) => (
          <div
            key={idx}
            className="bg-card border border-border rounded-2xl p-6 card-hover animate-fade-in-up"
            style={{ animationDelay: `${idx * 0.05}s` }}
          >
            <div className="flex items-start justify-between mb-4">
              <div className={`p-3 rounded-xl ${card.color}`}>
                <card.icon className="w-5 h-5" />
              </div>
              <span className={`text-xs font-medium ${card.positive ? 'text-green-600' : 'text-red-600'}`}>
                {card.change}
              </span>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">{card.label}</p>
              <p className="text-2xl font-bold">{card.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Transactions */}
      <div className="bg-card border border-border rounded-2xl overflow-hidden animate-fade-in-up animate-delay-300">
        <div className="px-6 py-4 border-b border-border">
          <h3 className="font-semibold text-lg">Recent Transactions</h3>
          <p className="text-sm text-muted-foreground mt-0.5">Last 10 UPI payments processed</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-muted/50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">ID</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">From → To</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Amount</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Risk</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {recentTransactions.map((txn) => (
                <tr key={txn.id} className="hover:bg-accent/50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-sm font-mono font-medium">{txn.id}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm">
                      <div className="font-medium">{txn.from}</div>
                      <div className="text-muted-foreground">→ {txn.to}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-sm font-semibold">{formatINR(txn.amount)}</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <RiskBadge level={txn.riskLevel} score={txn.riskScore} />
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      txn.status === 'completed' ? 'bg-green-50 text-green-700 dark:bg-green-950 dark:text-green-400' :
                      txn.status === 'pending' ? 'bg-amber-50 text-amber-700 dark:bg-amber-950 dark:text-amber-400' :
                      'bg-red-50 text-red-700 dark:bg-red-950 dark:text-red-400'
                    }`}>
                      {txn.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <WhatsAppShare transaction={txn} variant="icon" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
