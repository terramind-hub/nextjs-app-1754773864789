// Core finance types and interfaces for the personal finance app

export interface Account {
  id: string;
  name: string;
  type: 'checking' | 'savings' | 'credit' | 'investment' | 'cash';
  balance: number;
  currency: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export enum TransactionType {
  INCOME = 'income',
  EXPENSE = 'expense',
  TRANSFER = 'transfer'
}

export interface Transaction {
  id: string;
  accountId: string;
  type: TransactionType;
  amount: number;
  description: string;
  category: string;
  date: Date;
  tags?: string[];
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Category {
  id: string;
  name: string;
  type: TransactionType;
  color: string;
  icon?: string;
  parentId?: string;
  isActive: boolean;
  createdAt: Date;
}

export interface Budget {
  id: string;
  name: string;
  categoryId: string;
  amount: number;
  spent: number;
  period: 'weekly' | 'monthly' | 'quarterly' | 'yearly';
  startDate: Date;
  endDate: Date;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export type BudgetStatus = 'under' | 'near' | 'over' | 'exceeded';

export interface BudgetWithStatus extends Budget {
  status: BudgetStatus;
  percentage: number;
  remaining: number;
}

// Chart and analytics types
export interface ChartData {
  name: string;
  value: number;
  color?: string;
}

export interface MonthlyData {
  month: string;
  income: number;
  expenses: number;
  savings: number;
}

export interface CategorySpending {
  category: string;
  amount: number;
  percentage: number;
  color: string;
  transactions: number;
}

export interface FinancialSummary {
  totalIncome: number;
  totalExpenses: number;
  netSavings: number;
  accountsBalance: number;
  budgetUtilization: number;
  topCategories: CategorySpending[];
}

// Report types
export interface MonthlyReport {
  month: string;
  year: number;
  summary: FinancialSummary;
  categoryBreakdown: CategorySpending[];
  dailyTransactions: { date: string; amount: number; count: number }[];
  budgetPerformance: BudgetWithStatus[];
}

export interface YearlyReport {
  year: number;
  summary: FinancialSummary;
  monthlyData: MonthlyData[];
  categoryTrends: { category: string; months: MonthlyData[] }[];
  goalProgress: { goal: string; target: number; achieved: number }[];
}

// Form types
export interface TransactionFormData {
  accountId: string;
  type: TransactionType;
  amount: string;
  description: string;
  category: string;
  date: string;
  tags?: string;
  notes?: string;
}

export interface AccountFormData {
  name: string;
  type: Account['type'];
  balance: string;
  currency: string;
}

export interface BudgetFormData {
  name: string;
  categoryId: string;
  amount: string;
  period: Budget['period'];
  startDate: string;
  endDate: string;
}

// Filter and search types
export interface TransactionFilters {
  accountId?: string;
  type?: TransactionType;
  category?: string;
  dateFrom?: Date;
  dateTo?: Date;
  amountMin?: number;
  amountMax?: number;
  search?: string;
}

export interface DateRange {
  from: Date;
  to: Date;
}

// API response types
export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
  error?: string;
}

// Storage types
export interface StorageData {
  accounts: Account[];
  transactions: Transaction[];
  budgets: Budget[];
  categories: Category[];
  lastUpdated: Date;
}

// Currency types
export interface Currency {
  code: string;
  name: string;
  symbol: string;
}

// Notification types
export interface Notification {
  id: string;
  type: 'info' | 'warning' | 'error' | 'success';
  title: string;
  message: string;
  timestamp: Date;
  read: boolean;
}

// Settings types
export interface AppSettings {
  currency: string;
  dateFormat: string;
  theme: 'light' | 'dark' | 'system';
  notifications: {
    budgetAlerts: boolean;
    lowBalance: boolean;
    monthlyReports: boolean;
  };
  privacy: {
    hideBalances: boolean;
    requireAuth: boolean;
  };
}

// Export utility types
export type SortDirection = 'asc' | 'desc';
export type ViewMode = 'list' | 'grid' | 'chart';
export type TimePeriod = 'week' | 'month' | 'quarter' | 'year' | 'all';