// Seed data for the personal finance app
// This provides realistic dummy data when persistent storage is empty

export interface Account {
  id: string;
  name: string;
  type: 'checking' | 'savings' | 'credit' | 'investment';
  balance: number;
  currency: string;
  isActive: boolean;
  createdAt: Date;
}

export interface Transaction {
  id: string;
  amount: number;
  category: string;
  type: 'income' | 'expense';
  description: string;
  accountId: string;
  date: Date;
  tags?: string[];
}

export interface Budget {
  id: string;
  category: string;
  limit: number;
  spent: number;
  period: 'monthly' | 'yearly';
  isActive: boolean;
  createdAt: Date;
}

export interface Category {
  id: string;
  name: string;
  type: 'income' | 'expense';
  color: string;
  icon?: string;
}

// Seed accounts data
export const seedAccounts: Account[] = [
  {
    id: 'acc-1',
    name: 'Main Checking',
    type: 'checking',
    balance: 5420.50,
    currency: 'USD',
    isActive: true,
    createdAt: new Date('2024-01-01'),
  },
  {
    id: 'acc-2',
    name: 'Emergency Savings',
    type: 'savings',
    balance: 12500.00,
    currency: 'USD',
    isActive: true,
    createdAt: new Date('2024-01-01'),
  },
  {
    id: 'acc-3',
    name: 'Credit Card',
    type: 'credit',
    balance: -1250.75,
    currency: 'USD',
    isActive: true,
    createdAt: new Date('2024-01-15'),
  },
  {
    id: 'acc-4',
    name: 'Investment Portfolio',
    type: 'investment',
    balance: 25800.30,
    currency: 'USD',
    isActive: true,
    createdAt: new Date('2024-02-01'),
  },
];

// Export accounts alias for backward compatibility
export const accounts = seedAccounts;

// Seed categories data
export const seedCategories: Category[] = [
  // Income categories
  { id: 'cat-1', name: 'Salary', type: 'income', color: '#10b981' },
  { id: 'cat-2', name: 'Freelance', type: 'income', color: '#059669' },
  { id: 'cat-3', name: 'Investment Returns', type: 'income', color: '#047857' },
  { id: 'cat-4', name: 'Side Business', type: 'income', color: '#065f46' },
  
  // Expense categories
  { id: 'cat-5', name: 'Food & Dining', type: 'expense', color: '#ef4444' },
  { id: 'cat-6', name: 'Transportation', type: 'expense', color: '#dc2626' },
  { id: 'cat-7', name: 'Shopping', type: 'expense', color: '#b91c1c' },
  { id: 'cat-8', name: 'Entertainment', type: 'expense', color: '#991b1b' },
  { id: 'cat-9', name: 'Bills & Utilities', type: 'expense', color: '#7f1d1d' },
  { id: 'cat-10', name: 'Healthcare', type: 'expense', color: '#f97316' },
  { id: 'cat-11', name: 'Education', type: 'expense', color: '#ea580c' },
  { id: 'cat-12', name: 'Travel', type: 'expense', color: '#c2410c' },
  { id: 'cat-13', name: 'Home & Garden', type: 'expense', color: '#9a3412' },
  { id: 'cat-14', name: 'Insurance', type: 'expense', color: '#7c2d12' },
];

// Seed transactions data
export const seedTransactions: Transaction[] = [
  // Recent transactions (last 30 days)
  {
    id: 'txn-1',
    amount: 4500.00,
    category: 'Salary',
    type: 'income',
    description: 'Monthly salary deposit',
    accountId: 'acc-1',
    date: new Date('2024-12-01'),
    tags: ['work', 'monthly'],
  },
  {
    id: 'txn-2',
    amount: -85.50,
    category: 'Food & Dining',
    type: 'expense',
    description: 'Grocery shopping at Whole Foods',
    accountId: 'acc-1',
    date: new Date('2024-12-15'),
    tags: ['groceries'],
  },
  {
    id: 'txn-3',
    amount: -45.00,
    category: 'Transportation',
    type: 'expense',
    description: 'Gas station fill-up',
    accountId: 'acc-1',
    date: new Date('2024-12-14'),
    tags: ['gas', 'car'],
  },
  {
    id: 'txn-4',
    amount: -120.00,
    category: 'Bills & Utilities',
    type: 'expense',
    description: 'Electric bill payment',
    accountId: 'acc-1',
    date: new Date('2024-12-13'),
    tags: ['utilities', 'monthly'],
  },
  {
    id: 'txn-5',
    amount: 750.00,
    category: 'Freelance',
    type: 'income',
    description: 'Web development project payment',
    accountId: 'acc-1',
    date: new Date('2024-12-12'),
    tags: ['freelance', 'web-dev'],
  },
  {
    id: 'txn-6',
    amount: -65.99,
    category: 'Shopping',
    type: 'expense',
    description: 'Amazon purchase - electronics',
    accountId: 'acc-3',
    date: new Date('2024-12-11'),
    tags: ['online', 'electronics'],
  },
  {
    id: 'txn-7',
    amount: -25.00,
    category: 'Entertainment',
    type: 'expense',
    description: 'Movie tickets',
    accountId: 'acc-1',
    date: new Date('2024-12-10'),
    tags: ['movies', 'entertainment'],
  },
  {
    id: 'txn-8',
    amount: -180.00,
    category: 'Healthcare',
    type: 'expense',
    description: 'Doctor visit copay',
    accountId: 'acc-1',
    date: new Date('2024-12-09'),
    tags: ['medical', 'health'],
  },
  {
    id: 'txn-9',
    amount: 1000.00,
    category: 'Investment Returns',
    type: 'income',
    description: 'Dividend payment',
    accountId: 'acc-4',
    date: new Date('2024-12-08'),
    tags: ['dividends', 'investment'],
  },
  {
    id: 'txn-10',
    amount: -95.00,
    category: 'Bills & Utilities',
    type: 'expense',
    description: 'Internet bill',
    accountId: 'acc-1',
    date: new Date('2024-12-07'),
    tags: ['utilities', 'internet'],
  },
  // Older transactions for historical data
  {
    id: 'txn-11',
    amount: 4500.00,
    category: 'Salary',
    type: 'income',
    description: 'Monthly salary deposit',
    accountId: 'acc-1',
    date: new Date('2024-11-01'),
    tags: ['work', 'monthly'],
  },
  {
    id: 'txn-12',
    amount: -1200.00,
    category: 'Bills & Utilities',
    type: 'expense',
    description: 'Rent payment',
    accountId: 'acc-1',
    date: new Date('2024-11-01'),
    tags: ['rent', 'housing'],
  },
  {
    id: 'txn-13',
    amount: -350.00,
    category: 'Food & Dining',
    type: 'expense',
    description: 'Monthly groceries',
    accountId: 'acc-1',
    date: new Date('2024-11-15'),
    tags: ['groceries', 'monthly'],
  },
  {
    id: 'txn-14',
    amount: -200.00,
    category: 'Transportation',
    type: 'expense',
    description: 'Car maintenance',
    accountId: 'acc-1',
    date: new Date('2024-11-20'),
    tags: ['car', 'maintenance'],
  },
  {
    id: 'txn-15',
    amount: 500.00,
    category: 'Side Business',
    type: 'income',
    description: 'Consulting work',
    accountId: 'acc-1',
    date: new Date('2024-11-25'),
    tags: ['consulting', 'business'],
  },
];

// Export transactions alias for backward compatibility
export const transactions = seedTransactions;

// Seed budgets data
export const seedBudgets: Budget[] = [
  {
    id: 'budget-1',
    category: 'Food & Dining',
    limit: 600.00,
    spent: 385.50,
    period: 'monthly',
    isActive: true,
    createdAt: new Date('2024-01-01'),
  },
  {
    id: 'budget-2',
    category: 'Transportation',
    limit: 300.00,
    spent: 245.00,
    period: 'monthly',
    isActive: true,
    createdAt: new Date('2024-01-01'),
  },
  {
    id: 'budget-3',
    category: 'Entertainment',
    limit: 200.00,
    spent: 125.00,
    period: 'monthly',
    isActive: true,
    createdAt: new Date('2024-01-01'),
  },
  {
    id: 'budget-4',
    category: 'Shopping',
    limit: 400.00,
    spent: 265.99,
    period: 'monthly',
    isActive: true,
    createdAt: new Date('2024-01-01'),
  },
  {
    id: 'budget-5',
    category: 'Healthcare',
    limit: 500.00,
    spent: 180.00,
    period: 'monthly',
    isActive: true,
    createdAt: new Date('2024-01-01'),
  },
  {
    id: 'budget-6',
    category: 'Travel',
    limit: 2000.00,
    spent: 0.00,
    period: 'yearly',
    isActive: true,
    createdAt: new Date('2024-01-01'),
  },
];

// Export budgets alias for backward compatibility
export const budgets = seedBudgets;

// Chart data for analytics
export const seedChartData = {
  monthlyExpenses: [
    { month: 'Jan', amount: 2850 },
    { month: 'Feb', amount: 3200 },
    { month: 'Mar', amount: 2950 },
    { month: 'Apr', amount: 3100 },
    { month: 'May', amount: 2800 },
    { month: 'Jun', amount: 3350 },
    { month: 'Jul', amount: 3150 },
    { month: 'Aug', amount: 2900 },
    { month: 'Sep', amount: 3250 },
    { month: 'Oct', amount: 3050 },
    { month: 'Nov', amount: 3400 },
    { month: 'Dec', amount: 2750 },
  ],
  categoryBreakdown: [
    { category: 'Food & Dining', amount: 385.50, percentage: 25 },
    { category: 'Bills & Utilities', amount: 315.00, percentage: 20 },
    { category: 'Transportation', amount: 245.00, percentage: 16 },
    { category: 'Shopping', amount: 265.99, percentage: 17 },
    { category: 'Healthcare', amount: 180.00, percentage: 12 },
    { category: 'Entertainment', amount: 125.00, percentage: 8 },
    { category: 'Other', amount: 33.51, percentage: 2 },
  ],
  incomeVsExpenses: [
    { month: 'Jan', income: 5250, expenses: 2850 },
    { month: 'Feb', income: 5250, expenses: 3200 },
    { month: 'Mar', income: 5750, expenses: 2950 },
    { month: 'Apr', income: 5250, expenses: 3100 },
    { month: 'May', income: 5250, expenses: 2800 },
    { month: 'Jun', income: 6000, expenses: 3350 },
    { month: 'Jul', income: 5250, expenses: 3150 },
    { month: 'Aug', income: 5250, expenses: 2900 },
    { month: 'Sep', income: 5750, expenses: 3250 },
    { month: 'Oct', income: 5250, expenses: 3050 },
    { month: 'Nov', income: 5250, expenses: 3400 },
    { month: 'Dec', income: 6250, expenses: 2750 },
  ],
  savingsRate: [
    { month: 'Jan', rate: 45.7 },
    { month: 'Feb', rate: 39.0 },
    { month: 'Mar', rate: 48.7 },
    { month: 'Apr', rate: 41.0 },
    { month: 'May', rate: 46.7 },
    { month: 'Jun', rate: 44.2 },
    { month: 'Jul', rate: 40.0 },
    { month: 'Aug', rate: 44.8 },
    { month: 'Sep', rate: 43.5 },
    { month: 'Oct', rate: 41.9 },
    { month: 'Nov', rate: 35.2 },
    { month: 'Dec', rate: 56.0 },
  ],
};

// Helper functions for working with seed data
export const getAccountById = (id: string): Account | undefined => {
  return seedAccounts.find(account => account.id === id);
};

export const getCategoryById = (id: string): Category | undefined => {
  return seedCategories.find(category => category.id === id);
};

export const getCategoryByName = (name: string): Category | undefined => {
  return seedCategories.find(category => category.name === name);
};

export const getTransactionsByAccount = (accountId: string): Transaction[] => {
  return seedTransactions.filter(transaction => transaction.accountId === accountId);
};

export const getTransactionsByCategory = (category: string): Transaction[] => {
  return seedTransactions.filter(transaction => transaction.category === category);
};

export const getTransactionsByDateRange = (startDate: Date, endDate: Date): Transaction[] => {
  return seedTransactions.filter(transaction => 
    transaction.date >= startDate && transaction.date <= endDate
  );
};

export const getTotalBalance = (): number => {
  return seedAccounts.reduce((total, account) => total + account.balance, 0);
};

export const getTotalIncome = (period: 'month' | 'year' = 'month'): number => {
  const now = new Date();
  const startDate = period === 'month' 
    ? new Date(now.getFullYear(), now.getMonth(), 1)
    : new Date(now.getFullYear(), 0, 1);
  
  return seedTransactions
    .filter(transaction => 
      transaction.type === 'income' && 
      transaction.date >= startDate
    )
    .reduce((total, transaction) => total + transaction.amount, 0);
};

export const getTotalExpenses = (period: 'month' | 'year' = 'month'): number => {
  const now = new Date();
  const startDate = period === 'month' 
    ? new Date(now.getFullYear(), now.getMonth(), 1)
    : new Date(now.getFullYear(), 0, 1);
  
  return Math.abs(seedTransactions
    .filter(transaction => 
      transaction.type === 'expense' && 
      transaction.date >= startDate
    )
    .reduce((total, transaction) => total + transaction.amount, 0));
};