import { type Expense } from "./Expense";

export interface UserInfo {
  FirstName: string;
  LastName: string;
  email: string;
  password: string;
  YearlyIncome: number;
  Expenses: Expense[];
}
