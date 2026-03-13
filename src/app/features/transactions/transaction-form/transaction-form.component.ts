import { Component, OnInit, OnDestroy } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Subject, takeUntil } from 'rxjs';
import { TransactionService } from 'src/app/core/services/transaction.service';
import { CategoryService } from 'src/app/core/services/category.service';
import { Category } from 'src/app/core/models/category.model';
import { NumberOnlyDirective } from '../../shared/directives/number-only.directive';
import { Transaction } from 'src/app/core/models/transaction.model';
import { APP_CONSTANTS } from 'src/app/core/constants/app.constants';
import { futureDateValidator, positiveNumberValidator, maxDecimalsValidator } from 'src/app/core/validators/custom-validators';

@Component({
  selector: 'app-transaction-form',
  templateUrl: './transaction-form.component.html',
  styleUrls: ['./transaction-form.component.scss']
})
export class TransactionFormComponent implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();

  transactionForm: FormGroup;
  categories: Category[] = [];
  incomeCategories: Category[] = [];
  expenseCategories: Category[] = [];
  loading = false;
  isEditMode = false;
  transactionId: string | null = null;
  today = new Date();

  constructor(
    private fb: FormBuilder,
    private transactionService: TransactionService,
    private categoryService: CategoryService,
    private route: ActivatedRoute,
    private router: Router,
    private snackBar: MatSnackBar
  ) {
    this.transactionForm = this.createForm();
  }

  ngOnInit(): void {
    this.loadCategories();
    this.checkEditMode();
  }

  createForm(): FormGroup {
    return this.fb.group({
      type: ['expense', Validators.required],
      description: ['', [
        Validators.required,
        Validators.minLength(APP_CONSTANTS.VALIDATION.MIN_DESCRIPTION_LENGTH),
        Validators.maxLength(APP_CONSTANTS.VALIDATION.MAX_DESCRIPTION_LENGTH)
      ]],
      amount: ['', [
        Validators.required,
        Validators.min(APP_CONSTANTS.VALIDATION.MIN_AMOUNT),
        Validators.max(APP_CONSTANTS.VALIDATION.MAX_AMOUNT),
        positiveNumberValidator(),
        maxDecimalsValidator(APP_CONSTANTS.VALIDATION.MAX_DECIMALS)
      ]],
      categoryId: ['', Validators.required],
      date: [new Date(), [
        Validators.required,
        futureDateValidator()
      ]],
      notes: ['', Validators.maxLength(APP_CONSTANTS.VALIDATION.MAX_NOTES_LENGTH)]
    });
  }

  loadCategories(): void {
    this.categoryService.getCategories()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (categories) => {
          this.categories = categories;
          this.incomeCategories = categories.filter(c => c.type === 'income');
          this.expenseCategories = categories.filter(c => c.type === 'expense');
          this.updateCategoryValidators();
        },
        error: (error) => {
          console.error('Erro ao carregar categorias:', error);
          this.snackBar.open(
            APP_CONSTANTS.MESSAGES.ERROR.CATEGORIES_LOAD,
            'Fechar',
            { duration: APP_CONSTANTS.SNACKBAR.DURATION_ERROR }
          );
        }
      });
  }

  checkEditMode(): void {
    this.route.params.pipe(takeUntil(this.destroy$)).subscribe(params => {
      if (params['id']) {
        this.isEditMode = true;
        this.transactionId = params['id'];
        if (this.transactionId) {
          this.loadTransaction(this.transactionId);
        }
      }
    });
  }

  loadTransaction(id: string): void {
    this.loading = true;
    this.transactionService.getTransactionById(id)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (transaction) => {
          this.transactionForm.patchValue({
            type: transaction.type,
            description: transaction.description,
            amount: transaction.amount,
            categoryId: transaction.categoryId,
            date: new Date(transaction.date),
            notes: transaction.notes
          });
          this.loading = false;
        },
        error: (error) => {
          console.error('Erro ao carregar transação:', error);
          this.snackBar.open('Erro ao carregar transação', 'Fechar', { duration: 3000 });
          this.loading = false;
          this.router.navigate(['/transactions']);
        }
      });
  }

  onTypeChange(): void {
    this.updateCategoryValidators();
    this.transactionForm.patchValue({ categoryId: '' });
  }

  updateCategoryValidators(): void {
    const type = this.transactionForm.get('type')?.value;
    const categoryControl = this.transactionForm.get('categoryId');

    if (type === 'income') {
      categoryControl?.setValidators([Validators.required]);
    } else {
      categoryControl?.setValidators([Validators.required]);
    }
    categoryControl?.updateValueAndValidity();
  }

  getAvailableCategories(): Category[] {
    const type = this.transactionForm.get('type')?.value;
    return type === 'income' ? this.incomeCategories : this.expenseCategories;
  }

  onSubmit(): void {
    if (this.transactionForm.invalid) {
      this.markFormGroupTouched(this.transactionForm);
      this.snackBar.open(
        APP_CONSTANTS.MESSAGES.ERROR.INVALID_FORM,
        'Fechar',
        { duration: APP_CONSTANTS.SNACKBAR.DURATION_ERROR }
      );
      return;
    }

    this.loading = true;
    const formValue = this.transactionForm.value;

    if (this.isEditMode && this.transactionId) {
      this.transactionService.updateTransaction(this.transactionId, formValue)
        .pipe(takeUntil(this.destroy$))
        .subscribe({
          next: () => {
            this.snackBar.open(
              APP_CONSTANTS.MESSAGES.SUCCESS.TRANSACTION_UPDATED,
              'Fechar',
              { duration: APP_CONSTANTS.SNACKBAR.DURATION_SUCCESS }
            );
            this.router.navigate(['/transactions']);
          },
          error: (error) => {
            console.error('Erro ao atualizar transação:', error);
            this.snackBar.open(
              APP_CONSTANTS.MESSAGES.ERROR.TRANSACTION_UPDATE,
              'Fechar',
              { duration: APP_CONSTANTS.SNACKBAR.DURATION_ERROR }
            );
            this.loading = false;
          }
        });
    } else {
      this.transactionService.addTransaction(formValue)
        .pipe(takeUntil(this.destroy$))
        .subscribe({
          next: () => {
            this.snackBar.open(
              APP_CONSTANTS.MESSAGES.SUCCESS.TRANSACTION_ADDED,
              'Fechar',
              { duration: APP_CONSTANTS.SNACKBAR.DURATION_SUCCESS }
            );
            this.router.navigate(['/transactions']);
          },
          error: (error) => {
            console.error('Erro ao adicionar transação:', error);
            this.snackBar.open(
              APP_CONSTANTS.MESSAGES.ERROR.TRANSACTION_ADD,
              'Fechar',
              { duration: APP_CONSTANTS.SNACKBAR.DURATION_ERROR }
            );
            this.loading = false;
          }
        });
    }
  }

  onCancel(): void {
    this.router.navigate(['/transactions']);
  }

  private markFormGroupTouched(formGroup: FormGroup) {
    Object.values(formGroup.controls).forEach(control => {
      control.markAsTouched();
      if ((control as any).controls) {
        this.markFormGroupTouched(control as FormGroup);
      }
    });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
