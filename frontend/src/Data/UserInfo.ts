import { type Expense } from "./Expense";

export interface UserInfo {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  yearlyIncome: number;
  expenses: Expense[];
}

export interface UserRecord {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  yearlyIncome: number;
  expenses: Expense[];
}

export interface UserExpenseInfo {
  firstName: string;
  lastName: string;
  email: string;
  yearlyIncome: number;
  expenses: Expense[];
  monthlyIncome: number;
  totalMonthlyExpenses: number;
  remainingMonthlyIncome: number;
}
