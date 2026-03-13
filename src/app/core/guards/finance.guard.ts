import { Injectable } from '@angular/core';
import { CanActivate, Router, ActivatedRouteSnapshot } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { TransactionService } from '../services/transaction.service';
import { Observable, map, catchError, of } from 'rxjs';
import { APP_CONSTANTS } from '../constants/app.constants';

@Injectable({
  providedIn: 'root'
})
export class FinanceGuard implements CanActivate {
  constructor(
    private router: Router,
    private snackBar: MatSnackBar,
    private transactionService: TransactionService
  ) {}

  canActivate(route: ActivatedRouteSnapshot): Observable<boolean> {
    const transactionId = route.params['id'];

    if (!transactionId) {
      return of(true);
    }

    // Checo se a transação existe antes de deixar editar
    // Assim evito erro 404 na tela de edição
    return this.transactionService.getTransactionById(transactionId).pipe(
      map(() => true),
      catchError(() => {
        this.snackBar.open(
          APP_CONSTANTS.MESSAGES.ERROR.TRANSACTION_NOT_FOUND,
          'Fechar',
          { duration: APP_CONSTANTS.SNACKBAR.DURATION_ERROR }
        );
        this.router.navigate(['/transactions']);
        return of(false);
      })
    );
  }
}
