import { useState } from 'react';
import { Shield, Moon, Sun, Bell } from 'lucide-react';
import { AdminOverview } from './pages/AdminOverview';
import { MakePayment } from './pages/MakePayment';
import { PayDetect } from './pages/PayDetect';
import { Simulator } from './pages/Simulator';
import { FraudHeatmap } from './pages/FraudHeatmap';
import { BankInterface } from './pages/BankInterface';
import { AuditLogs } from './pages/AuditLogs';
import { Reports } from './pages/Reports';
import { Templates } from './pages/Templates';
import { Wallet } from './pages/Wallet';
import { BillPayments } from './pages/BillPayments';
import { SplitBills } from './pages/SplitBills';
import { Rewards } from './pages/Rewards';
import { FinanceDashboard } from './pages/FinanceDashboard';
import { Notifications } from './pages/Notifications';
import { LanguageSelector } from './components/bankshield/LanguageSelector';
import { IndiaFlag } from './components/bankshield/IndiaFlag';
import { useTranslation } from 'react-i18next';
import { cn } from './lib/bankshield-utils';
import './i18n';

type Page =
  | 'overview' | 'payment' | 'detect' | 'simulator' | 'heatmap'
  | 'bank' | 'logs' | 'reports' | 'templates'
  | 'wallet' | 'bills' | 'split' | 'rewards' | 'finance' | 'notifications';

type NavGroup = { label: string; pages: Array<{ id: Page; label: string; icon: string }> };

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('overview');
  const [darkMode, setDarkMode] = useState(false);
  const { t } = useTranslation();

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle('dark');
  };

  const navGroups: NavGroup[] = [
    {
      label: 'Payments',
      pages: [
        { id: 'overview',    label: t('nav.overview'),   icon: '📊' },
        { id: 'payment',     label: 'UPI Pay',            icon: '🇮🇳' },
        { id: 'wallet',      label: 'Wallet',             icon: '💳' },
        { id: 'bills',       label: 'Bills & Recharge',   icon: '⚡' },
        { id: 'split',       label: 'Split',              icon: '🤝' },
        { id: 'rewards',     label: 'Rewards',            icon: '🎁' },
        { id: 'finance',     label: 'Finance',            icon: '📈' },
        { id: 'notifications', label: 'Alerts',           icon: '🔔' },
      ],
    },
    {
      label: 'Fraud Tools',
      pages: [
        { id: 'detect',      label: t('nav.detect'),      icon: '🔍' },
        { id: 'simulator',   label: t('nav.simulator'),   icon: '🎮' },
        { id: 'heatmap',     label: t('nav.heatmap'),     icon: '🗺️' },
        { id: 'bank',        label: t('nav.bank'),        icon: '🏦' },
        { id: 'logs',        label: t('nav.logs'),        icon: '📋' },
        { id: 'reports',     label: t('nav.reports'),     icon: '📄' },
        { id: 'templates',   label: t('nav.templates'),   icon: '🎨' },
      ],
    },
  ];

  //const allPages = navGroups.flatMap(g => g.pages);

  const renderPage = () => {
    switch (currentPage) {
      case 'overview':      return <AdminOverview />;
      case 'payment':       return <MakePayment />;
      case 'wallet':        return <Wallet />;
      case 'bills':         return <BillPayments />;
      case 'split':         return <SplitBills />;
      case 'rewards':       return <Rewards />;
      case 'finance':       return <FinanceDashboard />;
      case 'notifications': return <Notifications />;
      case 'detect':        return <PayDetect />;
      case 'simulator':     return <Simulator />;
      case 'heatmap':       return <FraudHeatmap />;
      case 'bank':          return <BankInterface />;
      case 'logs':          return <AuditLogs />;
      case 'reports':       return <Reports />;
      case 'templates':     return <Templates />;
      default:              return <AdminOverview />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-card/80 backdrop-blur-xl border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <Shield className="w-7 h-7 text-primary" />
              <div>
                <h1 className="text-lg font-bold tracking-tight">BankShield Pro</h1>
                <p className="text-xs text-muted-foreground -mt-0.5">UPI Fraud Detection</p>
              </div>
              <IndiaFlag size={28} className="ml-2" />
            </div>
            <div className="flex items-center gap-3">
              <button onClick={() => setCurrentPage('notifications')} className="relative p-2 rounded-lg border border-border hover:bg-accent transition-colors">
                <Bell className="w-4 h-4" />
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">3</span>
              </button>
              <LanguageSelector />
              <button onClick={toggleDarkMode} className="p-2 rounded-lg border border-border hover:bg-accent transition-colors">
                {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Nav grouped */}
          <div className="flex gap-4 overflow-x-auto scrollbar-thin pb-0.5">
            {navGroups.map((group) => (
              <div key={group.label} className="flex items-center gap-0.5 flex-shrink-0">
                <span className="text-xs text-muted-foreground/50 uppercase tracking-wider font-semibold pr-2 border-r border-border mr-1 hidden sm:block">
                  {group.label}
                </span>
                {group.pages.map((page) => (
                  <button
                    key={page.id}
                    onClick={() => setCurrentPage(page.id)}
                    className={cn(
                      'flex items-center gap-1.5 px-3 py-2.5 text-sm font-medium rounded-lg whitespace-nowrap transition-colors',
                      currentPage === page.id
                        ? 'bg-primary text-primary-foreground'
                        : 'text-muted-foreground hover:text-foreground hover:bg-accent'
                    )}
                  >
                    <span className="text-base leading-none">{page.icon}</span>
                    <span className="hidden md:inline">{page.label}</span>
                  </button>
                ))}
              </div>
            ))}
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {renderPage()}
      </main>

      {/* Footer */}
      <footer className="border-t border-border mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <IndiaFlag size={20} />
              <span>Made for India's UPI Ecosystem</span>
            </div>
            <div className="flex items-center gap-4">
              <span>BankShield Pro v6.0.0</span>
              <span className="hidden sm:inline">•</span>
              <span>AI-Powered Fraud Detection + Google Pay Features</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
