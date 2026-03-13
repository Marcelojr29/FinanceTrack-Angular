import { Transaction } from './transaction.model';
import { Category } from './category.model';

export interface DashboardSummary {
    totalIncome: number;
    totalExpense: number;
    balance: number;
    recentTransactions: Transaction[];
    categoryBreakdown: CategoryBreakdown[];
    monthlyComparison: MonthlyComparison[];
}

export interface CategoryBreakdown {
    category: Category;
    total: number;
    percentage: number;
}

export interface MonthlyComparison {
    month: string;
    income: number;
    expense: number;
}
