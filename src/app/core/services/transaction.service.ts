import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { Transaction, TransactionFilter } from '../models/transaction.model';
import moment from 'moment';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class TransactionService {
  private apiUrl = `${environment.apiUrl}/transactions`;

  constructor(private http: HttpClient) { }

  getTransactions(filter?: TransactionFilter): Observable<Transaction[]> {
    return this.http.get<Transaction[]>(this.apiUrl).pipe(
      map(transactions => this.applyFilter(transactions, filter)),
      map(transactions => this.sortTransactions(transactions))
    );
  }

  getTransactionById(id: string): Observable<Transaction> {
    return this.http.get<Transaction>(`${this.apiUrl}/${id}`);
  }

  addTransaction(transaction: Omit<Transaction, 'id' | 'createdAt'>): Observable<Transaction> {
    const newTransaction = {
      ...transaction,
      id: this.generateId(),
      createdAt: new Date()
    };
    return this.http.post<Transaction>(this.apiUrl, newTransaction);
  }

  updateTransaction(id: string, transaction: Partial<Transaction>): Observable<Transaction> {
    const updatedTransaction = {
      ...transaction,
      updatedAt: new Date()
    };
    return this.http.patch<Transaction>(`${this.apiUrl}/${id}`, updatedTransaction);
  }

  deleteTransaction(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  getTransactionsByPeriod(startDate: Date, endDate: Date): Observable<Transaction[]> {
    return this.getTransactions().pipe(
      map(transactions => transactions.filter(t =>
        moment(t.date).isBetween(startDate, endDate, 'day', '[]')
      ))
    );
  }

  private applyFilter(transactions: Transaction[], filter?: TransactionFilter): Transaction[] {
    if (!filter) return transactions;

    let filtered = [...transactions];

    if (filter.type !== 'all') {
      filtered = filtered.filter(t => t.type === filter.type);
    }

    if (filter.startDate && filter.endDate) {
      filtered = filtered.filter(t =>
        moment(t.date).isBetween(filter.startDate, filter.endDate, 'day', '[]')
      );
    }

    if (filter.categoryId) {
      filtered = filtered.filter(t => t.categoryId === filter.categoryId);
    }

    if (filter.searchTerm) {
      const term = filter.searchTerm.toLowerCase();
      filtered = filtered.filter(t =>
        t.description.toLowerCase().includes(term) ||
        t.notes?.toLowerCase().includes(term)
      );
    }

    return filtered;
  }

  private sortTransactions(transactions: Transaction[]): Transaction[] {
    return transactions.sort((a, b) =>
      new Date(b.date).getTime() - new Date(a.date).getTime()
    );
  }

  private generateId(): string {
    return Math.random().toString(36).substr(2, 9);
  }
}
