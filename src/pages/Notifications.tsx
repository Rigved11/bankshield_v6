import { useState } from 'react';
import { Bell, Clock, Trash2, CheckCheck } from 'lucide-react';
import { cn } from '../lib/bankshield-utils';

interface Notification {
  id: string;
  type: 'payment' | 'fraud_alert' | 'bill_due' | 'reward' | 'promo';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  icon: string;
  priority: 'low' | 'medium' | 'high';
}

const INITIAL_NOTIFICATIONS: Notification[] = [
  { id: '1', type: 'fraud_alert', title: '🚨 Suspicious Transaction Blocked', message: 'A ₹45,000 transfer to an unknown UPI ID was blocked by BankShield AI. Risk score: 920/1000.', timestamp: '2 mins ago', read: false, icon: '🛡️', priority: 'high' },
  { id: '2', type: 'payment', title: '✅ Payment Successful', message: '₹1,840 paid to MSEDCL successfully. Transaction ID: TXN7829A', timestamp: '1 hour ago', read: false, icon: '💸', priority: 'low' },
  { id: '3', type: 'bill_due', title: '⏰ Jio Bill Overdue', message: 'Your Jio bill of ₹299 is overdue by 2 days. Pay now to avoid service interruption.', timestamp: '3 hours ago', read: false, icon: '📱', priority: 'high' },
  { id: '4', type: 'reward', title: '🎁 New Scratch Card Unlocked!', message: 'You earned a scratch card for paying your electricity bill. Tap to scratch!', timestamp: '5 hours ago', read: true, icon: '🎫', priority: 'medium' },
  { id: '5', type: 'fraud_alert', title: '⚠️ Unusual Login Attempt', message: 'A login attempt was detected from a new device in Delhi. Was this you?', timestamp: '1 day ago', read: true, icon: '🔐', priority: 'high' },
  { id: '6', type: 'payment', title: '💰 Money Received', message: 'Rahul sent you ₹1,050 for dinner split. Balance updated.', timestamp: '1 day ago', read: true, icon: '📥', priority: 'low' },
  { id: '7', type: 'promo', title: '🎉 Festival Cashback Offer', message: 'Get 10% cashback on all UPI payments above ₹500 this weekend!', timestamp: '2 days ago', read: true, icon: '🏷️', priority: 'low' },
  { id: '8', type: 'bill_due', title: '📅 ACT Fibernet Due Soon', message: 'Your broadband bill of ₹999 is due on May 1. Pay early to avoid late fees.', timestamp: '2 days ago', read: true, icon: '📶', priority: 'medium' },
];

const TYPE_STYLES = {
  fraud_alert: { bg: 'bg-red-50 dark:bg-red-950', border: 'border-red-200 dark:border-red-800', dot: 'bg-red-500' },
  payment: { bg: 'bg-green-50 dark:bg-green-950', border: 'border-green-200 dark:border-green-800', dot: 'bg-green-500' },
  bill_due: { bg: 'bg-amber-50 dark:bg-amber-950', border: 'border-amber-200 dark:border-amber-800', dot: 'bg-amber-500' },
  reward: { bg: 'bg-purple-50 dark:bg-purple-950', border: 'border-purple-200 dark:border-purple-800', dot: 'bg-purple-500' },
  promo: { bg: 'bg-blue-50 dark:bg-blue-950', border: 'border-blue-200 dark:border-blue-800', dot: 'bg-blue-500' },
};

export const Notifications = () => {
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
  const [filter, setFilter] = useState<'all' | 'unread' | 'alerts'>('all');

  const unreadCount = notifications.filter(n => !n.read).length;

  const markAllRead = () => setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  const markRead = (id: string) => setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  const deleteNotif = (id: string) => setNotifications(prev => prev.filter(n => n.id !== id));
  const clearAll = () => setNotifications([]);

  const filtered = notifications.filter(n => {
    if (filter === 'unread') return !n.read;
    if (filter === 'alerts') return n.type === 'fraud_alert';
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Notifications</h2>
          <p className="text-muted-foreground mt-1">
            {unreadCount > 0 ? `${unreadCount} unread notifications` : 'All caught up!'}
          </p>
        </div>
        <div className="flex gap-2">
          {unreadCount > 0 && (
            <button
              onClick={markAllRead}
              className="flex items-center gap-1.5 text-sm px-3 py-1.5 border border-border rounded-lg hover:bg-accent transition-colors"
            >
              <CheckCheck className="w-4 h-4" />
              Mark all read
            </button>
          )}
          {notifications.length > 0 && (
            <button
              onClick={clearAll}
              className="flex items-center gap-1.5 text-sm px-3 py-1.5 border border-border rounded-lg hover:bg-accent transition-colors text-destructive"
            >
              <Trash2 className="w-4 h-4" />
              Clear all
            </button>
          )}
        </div>
      </div>

      {/* Filter tabs */}
      <div className="flex gap-2">
        {([
          ['all', 'All', notifications.length],
          ['unread', 'Unread', unreadCount],
          ['alerts', 'Fraud Alerts', notifications.filter(n => n.type === 'fraud_alert').length],
        ] as const).map(([id, label, count]) => (
          <button
            key={id}
            onClick={() => setFilter(id)}
            className={cn(
              'flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium transition-all',
              filter === id
                ? 'bg-primary text-primary-foreground'
                : 'bg-secondary text-muted-foreground hover:text-foreground'
            )}
          >
            {label}
            {count > 0 && (
              <span className={cn(
                'text-xs px-1.5 py-0.5 rounded-full font-semibold',
                filter === id ? 'bg-white/20 text-white' : 'bg-border text-foreground'
              )}>
                {count}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Notifications list */}
      {filtered.length === 0 ? (
        <div className="text-center py-16">
          <Bell className="w-12 h-12 text-muted-foreground/30 mx-auto mb-3" />
          <p className="text-muted-foreground">No notifications here</p>
        </div>
      ) : (
        <div className="space-y-2">
          {filtered.map(notif => {
            const styles = TYPE_STYLES[notif.type];
            return (
              <div
                key={notif.id}
                className={cn(
                  'relative flex gap-4 p-4 rounded-2xl border transition-all cursor-pointer',
                  notif.read
                    ? 'bg-card border-border'
                    : cn(styles.bg, styles.border)
                )}
                onClick={() => markRead(notif.id)}
              >
                {/* Unread dot */}
                {!notif.read && (
                  <div className={cn('absolute right-4 top-4 w-2 h-2 rounded-full', styles.dot)} />
                )}

                <div className="text-2xl flex-shrink-0 mt-0.5">{notif.icon}</div>
                <div className="flex-1 min-w-0 pr-4">
                  <p className={cn('font-semibold text-sm', !notif.read && 'text-foreground')}>{notif.title}</p>
                  <p className="text-sm text-muted-foreground mt-0.5 leading-relaxed">{notif.message}</p>
                  <p className="text-xs text-muted-foreground mt-2 flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {notif.timestamp}
                  </p>
                </div>
                <button
                  onClick={e => { e.stopPropagation(); deleteNotif(notif.id); }}
                  className="flex-shrink-0 p-1 rounded-lg hover:bg-destructive/10 hover:text-destructive transition-colors self-start"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
