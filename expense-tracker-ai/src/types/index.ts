export type ExpenseCategory = 
  | 'Food'
  | 'Transportation'
  | 'Entertainment'
  | 'Shopping'
  | 'Bills'
  | 'Other';

export interface Expense {
  id: string;
  amount: number;
  category: ExpenseCategory;
  description: string;
  date: string;
  createdAt: string;
  updatedAt: string;
}

export interface ExpenseFormData {
  amount: number;
  category: ExpenseCategory;
  description: string;
  date: string;
}

export interface ExpenseSummary {
  totalExpenses: number;
  monthlyTotal: number;
  categoryTotals: Record<ExpenseCategory, number>;
  topCategories: Array<{
    category: ExpenseCategory;
    amount: number;
    percentage: number;
  }>;
}

export interface DateRange {
  startDate: string;
  endDate: string;
}

export interface ExpenseFilters {
  category?: ExpenseCategory | 'All';
  dateRange?: DateRange;
  searchQuery?: string;
}

export const EXPENSE_CATEGORIES: ExpenseCategory[] = [
  'Food',
  'Transportation',
  'Entertainment',
  'Shopping',
  'Bills',
  'Other'
];

export const CATEGORY_COLORS: Record<ExpenseCategory, string> = {
  Food: '#ef4444',
  Transportation: '#3b82f6',
  Entertainment: '#8b5cf6',
  Shopping: '#f59e0b',
  Bills: '#10b981',
  Other: '#6b7280'
};

// Cloud Export Types for Version 3
export type CloudIntegrationType =
  | 'google-sheets'
  | 'email'
  | 'dropbox'
  | 'onedrive'
  | 'notion'
  | 'slack'
  | 'zapier';

export type ExportSchedule = 'never' | 'daily' | 'weekly' | 'monthly' | 'custom';

export interface CloudIntegration {
  id: string;
  type: CloudIntegrationType;
  name: string;
  connected: boolean;
  lastSync?: string;
  status: 'active' | 'error' | 'pending';
  config?: Record<string, unknown>;
}

export interface ExportTemplate {
  id: string;
  name: string;
  description: string;
  icon: string;
  format: 'csv' | 'json' | 'pdf' | 'excel';
  filters?: ExpenseFilters;
  customFields?: string[];
  purpose: 'tax' | 'monthly' | 'category' | 'business' | 'personal';
}

export interface ExportHistory {
  id: string;
  templateId?: string;
  templateName?: string;
  exportedAt: string;
  format: string;
  recordCount: number;
  fileSize: string;
  destination: CloudIntegrationType | 'download';
  status: 'success' | 'failed' | 'processing';
  shareLink?: string;
  expiresAt?: string;
}

export interface ShareConfig {
  id: string;
  url: string;
  qrCode: string;
  expiresAt: string;
  accessCount: number;
  maxAccess?: number;
  password?: boolean;
  allowDownload: boolean;
}

export interface AutomationRule {
  id: string;
  name: string;
  enabled: boolean;
  trigger: 'schedule' | 'threshold' | 'category';
  schedule?: ExportSchedule;
  customCron?: string;
  integration: CloudIntegrationType;
  template: string;
  lastRun?: string;
  nextRun?: string;
}

export const CLOUD_INTEGRATIONS: Record<CloudIntegrationType, { name: string; color: string; icon: string }> = {
  'google-sheets': { name: 'Google Sheets', color: '#34a853', icon: '📊' },
  'email': { name: 'Email', color: '#ea4335', icon: '📧' },
  'dropbox': { name: 'Dropbox', color: '#0061ff', icon: '📦' },
  'onedrive': { name: 'OneDrive', color: '#0078d4', icon: '☁️' },
  'notion': { name: 'Notion', color: '#000000', icon: '📝' },
  'slack': { name: 'Slack', color: '#4a154b', icon: '💬' },
  'zapier': { name: 'Zapier', color: '#ff4a00', icon: '⚡' }
};

export const EXPORT_TEMPLATES: ExportTemplate[] = [
  {
    id: 'tax-report',
    name: 'Tax Report',
    description: 'Comprehensive report for tax filing with business expenses',
    icon: '📋',
    format: 'pdf',
    purpose: 'tax',
    customFields: ['Tax Category', 'Deductible Amount', 'Receipt Number']
  },
  {
    id: 'monthly-summary',
    name: 'Monthly Summary',
    description: 'Monthly spending overview with category breakdowns',
    icon: '📅',
    format: 'excel',
    purpose: 'monthly'
  },
  {
    id: 'category-analysis',
    name: 'Category Analysis',
    description: 'Deep dive into spending patterns by category',
    icon: '📈',
    format: 'csv',
    purpose: 'category'
  },
  {
    id: 'business-expenses',
    name: 'Business Expenses',
    description: 'Professional expense report for reimbursements',
    icon: '💼',
    format: 'pdf',
    purpose: 'business',
    filters: { category: 'All' }
  }
];