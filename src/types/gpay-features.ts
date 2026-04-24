// Google Pay-like feature types

export interface Contact {
  id: string;
  name: string;
  phone: string;
  upiId: string;
  avatar: string; // emoji or initials
  recentAmount?: number;
  isFavorite: boolean;
}

export interface BillPayment {
  id: string;
  category: 'electricity' | 'gas' | 'water' | 'broadband' | 'mobile' | 'subscription' | 'insurance';
  provider: string;
  accountId: string;
  dueDate: Date;
  amount: number;
  status: 'pending' | 'paid' | 'overdue';
  icon: string;
}

export interface SplitBill {
  id: string;
  title: string;
  totalAmount: number;
  paidBy: string;
  participants: SplitParticipant[];
  createdAt: Date;
  status: 'pending' | 'settled';
}

export interface SplitParticipant {
  name: string;
  upiId: string;
  amount: number;
  paid: boolean;
}

export interface RewardItem {
  id: string;
  type: 'scratch_card' | 'cashback' | 'coupon';
  title: string;
  value: number;
  expiry: Date;
  scratched: boolean;
  icon: string;
}

export interface SpendingCategory {
  category: string;
  icon: string;
  amount: number;
  count: number;
  color: string;
  percentage: number;
}

export interface LoanOffer {
  id: string;
  provider: string;
  amount: number;
  interestRate: number;
  tenure: number; // months
  emi: number;
  type: 'personal' | 'bnpl' | 'creditline';
}

export interface Notification {
  id: string;
  type: 'payment' | 'fraud_alert' | 'bill_due' | 'reward' | 'promo';
  title: string;
  message: string;
  timestamp: Date;
  read: boolean;
  icon: string;
  priority: 'low' | 'medium' | 'high';
}

export interface BudgetTracker {
  category: string;
  budgeted: number;
  spent: number;
  icon: string;
  color: string;
}
