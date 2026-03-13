import { Component, OnInit, AfterViewInit, OnDestroy, ViewChild } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Subject, takeUntil } from 'rxjs';
import { Transaction, TransactionFilter } from 'src/app/core/models/transaction.model';
import { TransactionService } from 'src/app/core/services/transaction.service';
import { CategoryService } from 'src/app/core/services/category.service';
import { Category } from 'src/app/core/models/category.model';
import { ConfirmationDialogComponent } from '../../shared/components/confirmation-dialog/confirmation-dialog.component';
import { Router } from '@angular/router';
import moment from 'moment';
import { APP_CONSTANTS } from 'src/app/core/constants/app.constants';

@Component({
  selector: 'app-transaction-list',
  templateUrl: './transaction-list.component.html',
  styleUrls: ['./transaction-list.component.scss']
})
export class TransactionListComponent implements OnInit, AfterViewInit, OnDestroy {
  private destroy$ = new Subject<void>();

  displayedColumns: string[] = ['date', 'description', 'category', 'amount', 'actions'];
  dataSource = new MatTableDataSource<Transaction>([]);
  categories: Category[] = [];
  loading = false;

  filter: TransactionFilter = {
    type: 'all'
  };

  filterTypes = [
    { value: 'all', label: 'Todas' },
    { value: 'income', label: 'Receitas' },
    { value: 'expense', label: 'Despesas' }
  ];

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(
    private transactionService: TransactionService,
    private categoryService: CategoryService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadCategories();
    this.loadTransactions();
  }

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  loadCategories(): void {
    this.categoryService.getCategories()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (categories) => {
          this.categories = categories;
        },
        error: (error) => {
          console.error('Erro ao carregar categorias:', error);
        }
      });
  }

  loadTransactions(): void {
    this.loading = true;
    this.transactionService.getTransactions(this.filter)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (transactions) => {
          this.dataSource.data = transactions;
          this.loading = false;
        },
        error: (error) => {
          console.error('Erro ao carregar transações:', error);
          this.snackBar.open(
            APP_CONSTANTS.MESSAGES.ERROR.TRANSACTION_LOAD,
            'Fechar',
            { duration: APP_CONSTANTS.SNACKBAR.DURATION_ERROR }
          );
          this.loading = false;
        }
      });
  }

  applyFilter(): void {
    this.loadTransactions();
  }

  resetFilters(): void {
    this.filter = {
      type: 'all'
    };
    this.loadTransactions();
  }

  getCategoryName(categoryId: string): string {
    const category = this.categories.find(c => c.id === categoryId);
    return category ? category.name : 'Sem categoria';
  }

  getCategoryColor(categoryId: string): string {
    const category = this.categories.find(c => c.id === categoryId);
    return category ? category.color : '#999';
  }

  getCategoryIcon(categoryId: string): string {
    const category = this.categories.find(c => c.id === categoryId);
    return category ? category.icon : 'help';
  }

  onEdit(transaction: Transaction): void {
    this.router.navigate(['/transactions/edit', transaction.id]);
  }

  onDelete(transaction: Transaction): void {
    const dialogRef = this.dialog.open(ConfirmationDialogComponent, {
      width: '400px',
      data: {
        title: 'Confirmar exclusão',
        message: `Deseja realmente excluir a transação "${transaction.description}"?`,
        confirmText: 'Excluir',
        cancelText: 'Cancelar'
      }
    });

    dialogRef.afterClosed()
      .pipe(takeUntil(this.destroy$))
      .subscribe(result => {
        if (result) {
          this.transactionService.deleteTransaction(transaction.id)
            .pipe(takeUntil(this.destroy$))
            .subscribe({
            next: () => {
              this.snackBar.open(
                APP_CONSTANTS.MESSAGES.SUCCESS.TRANSACTION_DELETED,
                'Fechar',
                { duration: APP_CONSTANTS.SNACKBAR.DURATION_SUCCESS }
              );
              this.loadTransactions();
            },
            error: (error) => {
              console.error('Erro ao excluir transação:', error);
              this.snackBar.open(
                APP_CONSTANTS.MESSAGES.ERROR.TRANSACTION_DELETE,
                'Fechar',
                { duration: APP_CONSTANTS.SNACKBAR.DURATION_ERROR }
              );
            }
          });
      }
    });
  }

  getTotalAmount(): number {
    return this.dataSource.data.reduce((sum, t) => {
      return t.type === 'income' ? sum + t.amount : sum - t.amount;
    }, 0);
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
