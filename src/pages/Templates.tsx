import { useState } from 'react';
import { Plus, Edit2, Trash2, Copy, Check } from 'lucide-react';
import { cn } from '../lib/bankshield-utils';

interface Template {
  id: string;
  name: string;
  type: 'alert' | 'receipt' | 'report' | 'notification';
  preview: string;
  used: number;
}

const TEMPLATES: Template[] = [
  { id: '1', name: 'Fraud Alert — WhatsApp', type: 'alert', preview: '🚨 *FRAUD ALERT* — High-risk transaction of ₹{amount} detected from {sender}…', used: 234 },
  { id: '2', name: 'Payment Receipt', type: 'receipt', preview: '✅ *Payment Successful!* ₹{amount} sent to {receiver}. TXN: {txn_id}…', used: 1892 },
  { id: '3', name: 'Weekly Fraud Summary', type: 'report', preview: '📊 *Weekly Report* — {fraud_count} frauds detected, ₹{amount_blocked} blocked…', used: 48 },
  { id: '4', name: 'Bill Due Reminder', type: 'notification', preview: '⏰ Your {bill_name} bill of ₹{amount} is due on {due_date}. Pay now!', used: 567 },
  { id: '5', name: 'Suspicious Login Alert', type: 'alert', preview: '🔐 New login detected from {device} in {location}. Was this you?', used: 89 },
];

const TYPE_COLORS: Record<Template['type'], string> = {
  alert: 'bg-red-50 dark:bg-red-950 text-red-700 dark:text-red-400',
  receipt: 'bg-green-50 dark:bg-green-950 text-green-700 dark:text-green-400',
  report: 'bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-400',
  notification: 'bg-amber-50 dark:bg-amber-950 text-amber-700 dark:text-amber-400',
};

export const Templates = () => {
  const [templates, setTemplates] = useState(TEMPLATES);
  const [copied, setCopied] = useState<string | null>(null);

  const copyTemplate = (id: string, preview: string) => {
    navigator.clipboard.writeText(preview);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  const deleteTemplate = (id: string) => setTemplates(prev => prev.filter(t => t.id !== id));

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Message Templates</h2>
          <p className="text-muted-foreground mt-1">Pre-built templates for alerts, receipts, and reports</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-xl font-medium hover:bg-primary/90 transition-colors">
          <Plus className="w-4 h-4" />New Template
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {templates.map(tmpl => (
          <div key={tmpl.id} className="bg-card border border-border rounded-2xl p-5 space-y-3">
            <div className="flex items-start justify-between">
              <div>
                <p className="font-semibold">{tmpl.name}</p>
                <span className={cn('text-xs px-2 py-0.5 rounded-full font-medium capitalize mt-1 inline-block', TYPE_COLORS[tmpl.type])}>{tmpl.type}</span>
              </div>
              <div className="flex gap-1">
                <button onClick={() => copyTemplate(tmpl.id, tmpl.preview)} className="p-1.5 rounded-lg hover:bg-accent transition-colors">
                  {copied === tmpl.id ? <Check className="w-4 h-4 text-green-600" /> : <Copy className="w-4 h-4 text-muted-foreground" />}
                </button>
                <button className="p-1.5 rounded-lg hover:bg-accent transition-colors"><Edit2 className="w-4 h-4 text-muted-foreground" /></button>
                <button onClick={() => deleteTemplate(tmpl.id)} className="p-1.5 rounded-lg hover:bg-accent transition-colors"><Trash2 className="w-4 h-4 text-muted-foreground hover:text-destructive" /></button>
              </div>
            </div>
            <div className="bg-muted/30 rounded-lg p-3 font-mono text-xs text-muted-foreground leading-relaxed">
              {tmpl.preview}
            </div>
            <p className="text-xs text-muted-foreground">Used {tmpl.used.toLocaleString()} times</p>
          </div>
        ))}
      </div>
    </div>
  );
};
