import { useState } from 'react';
import { TrendingUp, TrendingDown, AlertCircle, Target, BarChart3, PieChart } from 'lucide-react';
import { cn, formatINR } from '../lib/bankshield-utils';

const SPENDING_DATA = [
  { category: 'Food & Dining', icon: '🍔', amount: 8420, budget: 8000, color: '#f97316', percentage: 28 },
  { category: 'Shopping', icon: '🛍️', amount: 5890, budget: 6000, color: '#8b5cf6', percentage: 20 },
  { category: 'Transport', icon: '🚗', amount: 3240, budget: 3000, color: '#3b82f6', percentage: 11 },
  { category: 'Bills & Utilities', icon: '⚡', amount: 3830, budget: 4000, color: '#10b981', percentage: 13 },
  { category: 'Entertainment', icon: '🎬', amount: 2100, budget: 2000, color: '#f43f5e', percentage: 7 },
  { category: 'Health', icon: '💊', amount: 1200, budget: 2000, color: '#06b6d4', percentage: 4 },
  { category: 'Others', icon: '📦', amount: 5220, budget: 5000, color: '#6b7280', percentage: 17 },
];

const MONTHLY_TREND = [
  { month: 'Oct', amount: 28400 },
  { month: 'Nov', amount: 31200 },
  { month: 'Dec', amount: 42800 }, // festival
  { month: 'Jan', amount: 26900 },
  { month: 'Feb', amount: 29100 },
  { month: 'Mar', amount: 33600 },
  { month: 'Apr', amount: 29900, current: true },
];

const max = Math.max(...MONTHLY_TREND.map(m => m.amount));

export const FinanceDashboard = () => {
  const [view, setView] = useState<'overview' | 'budget' | 'trends'>('overview');

  const totalSpent = SPENDING_DATA.reduce((s, c) => s + c.amount, 0);
  const totalBudget = SPENDING_DATA.reduce((s, c) => s + c.budget, 0);
  const overBudget = SPENDING_DATA.filter(c => c.amount > c.budget);
  const savings = 45000 - totalSpent; // mock income

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Finance Dashboard</h2>
        <p className="text-muted-foreground mt-1">Your spending insights for April 2026</p>
      </div>

      {/* Big stat row */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-card border border-border rounded-2xl p-5">
          <p className="text-sm text-muted-foreground">Total Spent</p>
          <p className="text-2xl font-bold mt-1">{formatINR(totalSpent)}</p>
          <div className="flex items-center gap-1 mt-1">
            <TrendingDown className="w-4 h-4 text-green-600" />
            <span className="text-xs text-green-600">11% less than Mar</span>
          </div>
        </div>
        <div className="bg-card border border-border rounded-2xl p-5">
          <p className="text-sm text-muted-foreground">Monthly Budget</p>
          <p className="text-2xl font-bold mt-1">{formatINR(totalBudget)}</p>
          <div className="mt-2">
            <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
              <div
                className="h-full rounded-full bg-primary transition-all"
                style={{ width: `${Math.min((totalSpent / totalBudget) * 100, 100)}%` }}
              />
            </div>
            <p className="text-xs text-muted-foreground mt-1">{Math.round((totalSpent / totalBudget) * 100)}% used</p>
          </div>
        </div>
        <div className={cn('border rounded-2xl p-5', savings > 0 ? 'bg-green-50 dark:bg-green-950 border-green-200 dark:border-green-800' : 'bg-red-50 dark:bg-red-950 border-red-200 dark:border-red-800')}>
          <p className={cn('text-sm', savings > 0 ? 'text-green-700 dark:text-green-400' : 'text-red-700')}>Saved</p>
          <p className={cn('text-2xl font-bold mt-1', savings > 0 ? 'text-green-900 dark:text-green-200' : 'text-red-700')}>
            {formatINR(Math.abs(savings))}
          </p>
          <div className="flex items-center gap-1 mt-1">
            <TrendingUp className={cn('w-4 h-4', savings > 0 ? 'text-green-600' : 'text-red-600')} />
            <span className={cn('text-xs', savings > 0 ? 'text-green-600' : 'text-red-600')}>
              {Math.round((savings / 45000) * 100)}% savings rate
            </span>
          </div>
        </div>
      </div>

      {/* Alert if over budget */}
      {overBudget.length > 0 && (
        <div className="bg-amber-50 dark:bg-amber-950 border border-amber-200 dark:border-amber-800 rounded-2xl p-4 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-amber-900 dark:text-amber-200">Budget Alerts</p>
            <p className="text-sm text-amber-700 dark:text-amber-400 mt-0.5">
              You've exceeded budget in: {overBudget.map(c => c.category).join(', ')}
            </p>
          </div>
        </div>
      )}

      {/* Tabs */}
      <div className="flex gap-1 bg-muted/50 rounded-xl p-1">
        {([['overview', 'Spending', PieChart], ['budget', 'Budget', Target], ['trends', 'Trends', BarChart3]] as const).map(([id, label, Icon]) => (
          <button
            key={id}
            onClick={() => setView(id)}
            className={cn(
              'flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-lg text-sm font-medium transition-all',
              view === id ? 'bg-card shadow-sm text-foreground' : 'text-muted-foreground hover:text-foreground'
            )}
          >
            <Icon className="w-4 h-4" />
            {label}
          </button>
        ))}
      </div>

      {/* Overview */}
      {view === 'overview' && (
        <div className="space-y-4">
          {/* Visual pie representation */}
          <div className="bg-card border border-border rounded-2xl p-5">
            <h3 className="font-semibold mb-4">Spending Breakdown</h3>
            <div className="space-y-3">
              {SPENDING_DATA.map(cat => (
                <div key={cat.category}>
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2">
                      <span>{cat.icon}</span>
                      <span className="text-sm font-medium">{cat.category}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-xs text-muted-foreground">{cat.percentage}%</span>
                      <span className="text-sm font-semibold">{formatINR(cat.amount)}</span>
                    </div>
                  </div>
                  <div className="h-2 bg-secondary rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-700"
                      style={{ width: `${cat.percentage}%`, backgroundColor: cat.color }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Budget */}
      {view === 'budget' && (
        <div className="space-y-3">
          {SPENDING_DATA.map(cat => {
            const pct = Math.min((cat.amount / cat.budget) * 100, 100);
            const over = cat.amount > cat.budget;
            return (
              <div key={cat.category} className={cn(
                'bg-card border rounded-2xl p-4',
                over ? 'border-red-200 dark:border-red-800' : 'border-border'
              )}>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">{cat.icon}</span>
                    <span className="font-medium text-sm">{cat.category}</span>
                    {over && <span className="text-xs text-red-600 bg-red-50 dark:bg-red-950 px-2 py-0.5 rounded-full">Over budget!</span>}
                  </div>
                  <div className="text-right">
                    <span className={cn('text-sm font-bold', over ? 'text-red-600' : 'text-foreground')}>
                      {formatINR(cat.amount)}
                    </span>
                    <span className="text-xs text-muted-foreground"> / {formatINR(cat.budget)}</span>
                  </div>
                </div>
                <div className="h-2 bg-secondary rounded-full overflow-hidden">
                  <div
                    className={cn('h-full rounded-full transition-all duration-700', over ? 'bg-red-500' : 'bg-primary')}
                    style={{ width: `${pct}%` }}
                  />
                </div>
                {over && (
                  <p className="text-xs text-red-600 mt-1">
                    ₹{(cat.amount - cat.budget).toLocaleString()} over budget
                  </p>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Trends */}
      {view === 'trends' && (
        <div className="bg-card border border-border rounded-2xl p-5">
          <h3 className="font-semibold mb-6">Monthly Spending Trend</h3>
          <div className="flex items-end gap-3 h-48">
            {MONTHLY_TREND.map(item => (
              <div key={item.month} className="flex-1 flex flex-col items-center gap-2">
                <div className="w-full relative flex items-end" style={{ height: '160px' }}>
                  <div
                    className={cn(
                      'w-full rounded-t-lg transition-all duration-700',
                      item.current ? 'bg-primary' : 'bg-secondary hover:bg-primary/40'
                    )}
                    style={{ height: `${(item.amount / max) * 160}px` }}
                  />
                </div>
                <p className="text-xs font-medium text-muted-foreground">{item.month}</p>
                <p className="text-xs font-semibold">₹{(item.amount / 1000).toFixed(0)}k</p>
              </div>
            ))}
          </div>

          <div className="mt-6 pt-4 border-t border-border grid grid-cols-3 gap-4 text-center">
            <div>
              <p className="text-xs text-muted-foreground">Highest Month</p>
              <p className="font-bold">Dec</p>
              <p className="text-xs text-muted-foreground">₹42.8k</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">6-Month Avg</p>
              <p className="font-bold">₹31.9k</p>
              <p className="text-xs text-muted-foreground">per month</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Trend</p>
              <p className="font-bold text-green-600">↓ 11%</p>
              <p className="text-xs text-muted-foreground">vs last month</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
