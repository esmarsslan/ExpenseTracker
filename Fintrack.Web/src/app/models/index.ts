// Auth
export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  username: string;
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  userId: number;
  email: string;
}

// Income
export interface Income {
  id: number;
  amount: number;
  date: string;
  description: string;
}

export interface CreateIncome {
  amount: number;
  date: string;
  description: string;
}

// Expense
export interface Expense {
  id: number;
  categoryId: number;
  categoryName: string;
  amount: number;
  date: string;
  description: string;
}

export interface CreateExpense {
  categoryId: number;
  amount: number;
  date: string;
  description: string;
}

export interface UpdateExpense {
  categoryId: number;
  amount: number;
  date: string;
  description: string;
}

// Category
export interface ExpenseCategory {
  id: number;
  name: string;
  description: string;
}

// Reports
export interface MonthlySummary {
  totalIncome: number;
  totalExpense: number;
  balance: number;
  categoryBreakdown: { [key: string]: number };
}
