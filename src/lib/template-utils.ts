import type { Template } from '../types/bankshield';
import { generateId } from './bankshield-utils';

export const createTemplate = (
  name: string,
  description: string,
  fields: string[],
  branding: Template['branding']
): Template => ({
  id: generateId(),
  name,
  description,
  fields,
  branding,
  createdAt: new Date(),
  updatedAt: new Date(),
});

export const exportTemplates = (templates: Template[]): void => {
  const json = JSON.stringify(templates, null, 2);
  const blob = new Blob([json], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `bankshield-templates-${Date.now()}.json`;
  a.click();
  URL.revokeObjectURL(url);
};

export const importTemplates = (file: File): Promise<Template[]> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target?.result as string);
        if (!Array.isArray(data)) throw new Error('Invalid format: expected array');
        const validated = data.map((t: unknown) => {
          const item = t as Record<string, unknown>;
          if (!item.name || !item.fields) throw new Error('Missing required fields');
          return {
            ...item,
            id: item.id || generateId(),
            createdAt: new Date(item.createdAt as string || Date.now()),
            updatedAt: new Date(item.updatedAt as string || Date.now()),
          } as Template;
        });
        resolve(validated);
      } catch (err) {
        reject(err);
      }
    };
    reader.onerror = () => reject(new Error('File read failed'));
    reader.readAsText(file);
  });
};

export const DEFAULT_TEMPLATES: Template[] = [
  createTemplate(
    'Standard Fraud Report',
    'Default fraud detection report template',
    ['transactionId', 'amount', 'from', 'to', 'riskScore', 'fraudFlags', 'timestamp'],
    { primaryColor: '#2563eb', logoText: 'BankShield' }
  ),
  createTemplate(
    'Executive Summary',
    'High-level summary for management',
    ['totalTransactions', 'fraudDetected', 'amountProtected', 'successRate'],
    { primaryColor: '#7c3aed', logoText: 'BankShield Executive' }
  ),
  createTemplate(
    'Compliance Report',
    'Regulatory compliance documentation',
    ['transactionId', 'amount', 'status', 'auditTrail', 'timestamp', 'deviceId'],
    { primaryColor: '#059669', logoText: 'BankShield Compliance' }
  ),
];
