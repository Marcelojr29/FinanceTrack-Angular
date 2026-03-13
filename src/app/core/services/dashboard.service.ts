import { Injectable } from '@angular/core';
import { Observable, combineLatest, map } from 'rxjs';
import { TransactionService } from './transaction.service';
import { CategoryService } from './category.service';
import { DashboardSummary, CategoryBreakdown, MonthlyComparison } from '../models/dashboard.model';
import { Transaction } from '../models/transaction.model';
import moment from 'moment';

@Injectable({
  providedIn: 'root'
})
export class DashboardService {

  constructor(
    private transactionService: TransactionService,
    private categoryService: CategoryService
  ) { }

  getDashboardSummary(): Observable<DashboardSummary> {
    return combineLatest([
      this.transactionService.getTransactions(),
      this.categoryService.getCategories()
    ]).pipe(
      map(([transactions, categories]) => {
        const totalIncome = this.calculateTotalByType(transactions, 'income');
        const totalExpense = this.calculateTotalByType(transactions, 'expense');
        const recentTransactions = this.getRecentTransactions(transactions);
        const categoryBreakdown = this.calculateCategoryBreakdown(transactions, categories);
        const monthlyComparison = this.calculateMonthlyComparison(transactions);

        return {
          totalIncome,
          totalExpense,
          balance: totalIncome - totalExpense,
          recentTransactions,
          categoryBreakdown,
          monthlyComparison
        };
      })
    );
  }

  private calculateTotalByType(transactions: Transaction[], type: 'income' | 'expense'): number {
    return transactions
      .filter(t => t.type === type)
      .reduce((sum, t) => sum + t.amount, 0);
  }

  private getRecentTransactions(transactions: Transaction[]): Transaction[] {
    return transactions
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .slice(0, 5);
  }

  private calculateCategoryBreakdown(
    transactions: Transaction[],
    categories: any[]
  ): CategoryBreakdown[] {
    const expenseTransactions = transactions.filter(t => t.type === 'expense');
    const totalExpense = expenseTransactions.reduce((sum, t) => sum + t.amount, 0);

    const breakdown = categories
      .filter(c => c.type === 'expense')
      .map(category => {
        const total = expenseTransactions
          .filter(t => t.categoryId === category.id)
          .reduce((sum, t) => sum + t.amount, 0);

        return {
          category,
          total,
          percentage: totalExpense > 0 ? (total / totalExpense) * 100 : 0
        };
      })
      .filter(item => item.total > 0)
      .sort((a, b) => b.total - a.total);

    return breakdown;
  }

  private calculateMonthlyComparison(transactions: Transaction[]): MonthlyComparison[] {
    const last6Months = [];
    const now = moment();

    for (let i = 5; i >= 0; i--) {
      const month = moment(now).subtract(i, 'months');
      const monthTransactions = transactions.filter(t =>
        moment(t.date).isSame(month, 'month')
      );

      last6Months.push({
        month: month.format('MMM/YYYY'),
        income: this.calculateTotalByType(monthTransactions, 'income'),
        expense: this.calculateTotalByType(monthTransactions, 'expense')
      });
    }

    return last6Months;
  }
}
