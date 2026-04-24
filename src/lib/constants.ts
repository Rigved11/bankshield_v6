import type { UPIApp } from '../types/bankshield';

export const UPI_APPS: UPIApp[] = [
  { id: 'gpay', name: 'Google Pay', icon: '🟢', scheme: 'tez' },
  { id: 'phonepe', name: 'PhonePe', icon: '🟣', scheme: 'phonepe' },
  { id: 'paytm', name: 'Paytm', icon: '🔵', scheme: 'paytmmp' },
  { id: 'bhim', name: 'BHIM', icon: '🟠', scheme: 'upi' },
  { id: 'amazonpay', name: 'Amazon Pay', icon: '🟡', scheme: 'amazonpay' },
  { id: 'whatsapp', name: 'WhatsApp Pay', icon: '💚', scheme: 'whatsapp' },
  { id: 'cred', name: 'CRED', icon: '⚫', scheme: 'credpay' },
  { id: 'slice', name: 'Slice', icon: '🔴', scheme: 'slicepay' },
];

export const INDIA_STATES = [
  'Maharashtra', 'Delhi', 'Karnataka', 'Tamil Nadu', 'Telangana',
  'Gujarat', 'Rajasthan', 'Uttar Pradesh', 'West Bengal', 'Kerala',
  'Madhya Pradesh', 'Punjab', 'Haryana', 'Bihar', 'Odisha',
];

export const FRAUD_FLAG_TYPES = [
  'New receiver',
  'Unusual amount',
  'Suspicious VPA pattern',
  'High-risk device',
  'Location anomaly',
  'Velocity check failed',
  'Blacklisted VPA',
  'New device',
  'Night-time transaction',
  'Multiple failed attempts',
];

export const RISK_THRESHOLDS = {
  LOW: 300,
  MEDIUM: 600,
  HIGH: 800,
  CRITICAL: 1000,
};

export const SUPPORTED_LANGUAGES = [
  { code: 'en', name: 'English', nativeName: 'English', flag: '🇬🇧' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिन्दी', flag: '🇮🇳' },
  { code: 'mr', name: 'Marathi', nativeName: 'मराठी', flag: '🇮🇳' },
] as const;

export const APP_VERSION = '5.0.0';
export const APP_NAME = 'BankShield Pro';

export const HEATMAP_DATA = [
  { city: 'Mumbai', state: 'Maharashtra', lat: 19.076, lng: 72.877, fraudCount: 1247, totalAmount: 8934000 },
  { city: 'Delhi', state: 'Delhi', lat: 28.704, lng: 77.102, fraudCount: 1089, totalAmount: 7823000 },
  { city: 'Bengaluru', state: 'Karnataka', lat: 12.972, lng: 77.594, fraudCount: 876, totalAmount: 6541000 },
  { city: 'Hyderabad', state: 'Telangana', lat: 17.387, lng: 78.491, fraudCount: 743, totalAmount: 5234000 },
  { city: 'Chennai', state: 'Tamil Nadu', lat: 13.083, lng: 80.270, fraudCount: 612, totalAmount: 4123000 },
  { city: 'Pune', state: 'Maharashtra', lat: 18.520, lng: 73.856, fraudCount: 534, totalAmount: 3892000 },
  { city: 'Kolkata', state: 'West Bengal', lat: 22.573, lng: 88.363, fraudCount: 489, totalAmount: 3412000 },
  { city: 'Ahmedabad', state: 'Gujarat', lat: 23.023, lng: 72.572, fraudCount: 378, totalAmount: 2891000 },
  { city: 'Jaipur', state: 'Rajasthan', lat: 26.912, lng: 75.787, fraudCount: 312, totalAmount: 2345000 },
  { city: 'Lucknow', state: 'Uttar Pradesh', lat: 26.847, lng: 80.947, fraudCount: 289, totalAmount: 2134000 },
];
