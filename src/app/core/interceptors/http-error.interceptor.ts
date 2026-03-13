import { Injectable } from '@angular/core';
import { HttpEvent, HttpInterceptor, HttpHandler, HttpRequest, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, retry } from 'rxjs/operators';
import { MatSnackBar } from '@angular/material/snack-bar';
import { APP_CONSTANTS } from '../constants/app.constants';

@Injectable()
export class HttpErrorInterceptor implements HttpInterceptor {
  constructor(private snackBar: MatSnackBar) {}

  intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    return next.handle(request).pipe(
      retry(1), // Tento de novo uma vez antes de desistir
      catchError((error: HttpErrorResponse) => {
        let errorMessage = '';

        if (error.error instanceof ErrorEvent) {
          // Erro do lado do cliente (tipo sem internet)
          errorMessage = `Erro: ${error.error.message}`;
        } else {
          // Erro do lado do servidor (API com problema)
          errorMessage = `Código: ${error.status}\nMensagem: ${error.message}`;
        }

        // Deixo no console pra debugar quando preciso
        console.error('HTTP Error:', errorMessage);

        // Mostro uma mensagem pro usuário, exceto 404 que já é tratado direto nos components
        if (error.status !== 404) {
          this.snackBar.open(
            'Ocorreu um erro na conexão. Tente novamente.',
            'Fechar',
            { duration: APP_CONSTANTS.SNACKBAR.DURATION_ERROR }
          );
        }

        return throwError(() => error);
      })
    );
  }
}
