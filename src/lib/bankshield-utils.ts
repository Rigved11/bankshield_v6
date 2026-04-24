import type { Transaction, FraudFlag, DashboardMetrics } from '../types/bankshield';
import { FRAUD_FLAG_TYPES, RISK_THRESHOLDS } from './constants';

// Generate a random ID
export const generateId = (): string =>
  Math.random().toString(36).substring(2, 11).toUpperCase();

// Format Indian currency
export const formatINR = (amount: number): string => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

// Format large numbers
export const formatLargeNumber = (num: number): string => {
  if (num >= 10000000) return `₹${(num / 10000000).toFixed(1)}Cr`;
  if (num >= 100000) return `₹${(num / 100000).toFixed(1)}L`;
  if (num >= 1000) return `₹${(num / 1000).toFixed(1)}K`;
  return `₹${num}`;
};

// Calculate risk level from score
export const getRiskLevel = (score: number): Transaction['riskLevel'] => {
  if (score < RISK_THRESHOLDS.LOW) return 'low';
  if (score < RISK_THRESHOLDS.MEDIUM) return 'medium';
  if (score < RISK_THRESHOLDS.HIGH) return 'high';
  return 'critical';
};

// Get risk color
export const getRiskColor = (level: Transaction['riskLevel']): string => {
  switch (level) {
    case 'low': return 'text-green-600';
    case 'medium': return 'text-amber-600';
    case 'high': return 'text-orange-600';
    case 'critical': return 'text-red-600';
  }
};

// Get risk background color
export const getRiskBgColor = (level: Transaction['riskLevel']): string => {
  switch (level) {
    case 'low': return 'status-safe';
    case 'medium': return 'status-warning';
    case 'high': return 'status-warning';
    case 'critical': return 'status-danger';
  }
};

// Validate VPA
export const validateVPA = (vpa: string): { valid: boolean; message?: string } => {
  const vpaRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9]+$/;
  if (!vpa) return { valid: false, message: 'VPA is required' };
  if (!vpaRegex.test(vpa)) return { valid: false, message: 'Invalid VPA format (example@upi)' };
  if (vpa.length < 5) return { valid: false, message: 'VPA too short' };
  return { valid: true };
};

// Generate mock fraud flags
export const generateFraudFlags = (riskScore: number): FraudFlag[] => {
  const flags: FraudFlag[] = [];
  const count = riskScore < 300 ? 0 : riskScore < 600 ? 1 : riskScore < 800 ? 2 : 3;
  const shuffled = [...FRAUD_FLAG_TYPES].sort(() => Math.random() - 0.5);
  for (let i = 0; i < count; i++) {
    flags.push({
      type: shuffled[i],
      severity: riskScore < 600 ? 'low' : riskScore < 800 ? 'medium' : 'high',
      description: `Detected: ${shuffled[i]}`,
    });
  }
  return flags;
};

// Generate mock transaction
export const generateTransaction = (override?: Partial<Transaction>): Transaction => {
  const vpas = [
    'user123@upi', 'merchant@paytm', 'shop@okaxis', 'vendor@ybl',
    'store@icici', 'buyer@okicici', 'seller@okhdfcbank', 'customer@apl',
  ];
  const apps = ['Google Pay', 'PhonePe', 'Paytm', 'BHIM', 'Amazon Pay'];
  const riskScore = Math.floor(Math.random() * 1000);

  return {
    id: generateId(),
    from: vpas[Math.floor(Math.random() * vpas.length)],
    to: vpas[Math.floor(Math.random() * vpas.length)],
    amount: Math.floor(Math.random() * 50000) + 100,
    timestamp: new Date(Date.now() - Math.random() * 86400000 * 7),
    status: riskScore > 800 ? 'flagged' : riskScore > 600 ? 'pending' : 'completed',
    riskScore,
    riskLevel: getRiskLevel(riskScore),
    upiApp: apps[Math.floor(Math.random() * apps.length)],
    note: Math.random() > 0.5 ? 'Payment for services' : undefined,
    fraudFlags: generateFraudFlags(riskScore),
    location: 'Mumbai, Maharashtra',
    deviceId: generateId(),
    ...override,
  };
};

// Generate multiple transactions
export const generateTransactions = (count: number): Transaction[] =>
  Array.from({ length: count }, () => generateTransaction());

// Calculate dashboard metrics
export const calculateMetrics = (transactions: Transaction[]): DashboardMetrics => {
  const fraudulent = transactions.filter(t => t.riskLevel === 'critical' || t.riskLevel === 'high');
  const amountProtected = fraudulent.reduce((sum, t) => sum + t.amount, 0);
  const avgRiskScore = transactions.reduce((sum, t) => sum + t.riskScore, 0) / transactions.length;

  return {
    totalTransactions: transactions.length,
    fraudDetected: fraudulent.length,
    amountProtected,
    successRate: ((transactions.length - fraudulent.length) / transactions.length) * 100,
    avgRiskScore: Math.round(avgRiskScore),
    activeAlerts: transactions.filter(t => t.status === 'flagged').length,
  };
};

// Build UPI deep link
export const buildUPILink = (vpa: string, amount?: number, name?: string, note?: string): string => {
  let url = `upi://pay?pa=${encodeURIComponent(vpa)}`;
  if (name) url += `&pn=${encodeURIComponent(name)}`;
  if (amount) url += `&am=${amount}&cu=INR`;
  if (note) url += `&tn=${encodeURIComponent(note)}`;
  return url;
};

// cn utility
export const cn = (...classes: (string | undefined | null | false)[]): string =>
  classes.filter(Boolean).join(' ');
