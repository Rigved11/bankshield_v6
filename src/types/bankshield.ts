// Core transaction types
export interface Transaction {
  id: string;
  from: string;
  to: string;
  amount: number;
  timestamp: Date;
  status: 'completed' | 'pending' | 'flagged' | 'blocked';
  riskScore: number;
  riskLevel: 'low' | 'medium' | 'high' | 'critical';
  upiApp: string;
  note?: string;
  fraudFlags: FraudFlag[];
  location?: string;
  deviceId?: string;
}

export interface FraudFlag {
  type: string;
  severity: 'low' | 'medium' | 'high';
  description: string;
}

export interface UPIApp {
  id: string;
  name: string;
  icon: string;
  scheme: string;
}

export interface Template {
  id: string;
  name: string;
  description: string;
  fields: string[];
  branding: {
    primaryColor: string;
    logoText: string;
  };
  createdAt: Date;
  updatedAt: Date;
}

export interface AuditLog {
  id: string;
  action: string;
  user: string;
  timestamp: Date;
  details: string;
  severity: 'info' | 'warning' | 'critical';
}

export interface DashboardMetrics {
  totalTransactions: number;
  fraudDetected: number;
  amountProtected: number;
  successRate: number;
  avgRiskScore: number;
  activeAlerts: number;
}

export interface HeatmapData {
  city: string;
  state: string;
  lat: number;
  lng: number;
  fraudCount: number;
  totalAmount: number;
}

export interface PaymentRequest {
  vpa: string;
  amount?: number;
  name?: string;
  note?: string;
  transactionId?: string;
}

export type Language = 'en' | 'hi' | 'mr';
export type Theme = 'light' | 'dark' | 'system';

export interface AppSettings {
  language: Language;
  theme: Theme;
  alertsEnabled: boolean;
  whatsappEnabled: boolean;
}
