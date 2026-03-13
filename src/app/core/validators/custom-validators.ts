import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

/**
 * Valida se a data não é futura
 */
export function futureDateValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (!control.value) {
      return null;
    }

    const selectedDate = new Date(control.value);
    const today = new Date();
    today.setHours(23, 59, 59, 999);

    return selectedDate > today ? { futureDate: true } : null;
  };
}

/**
 * Valida se o valor é um número positivo
 */
export function positiveNumberValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (!control.value) {
      return null;
    }

    const value = Number(control.value);
    return value <= 0 ? { positiveNumber: true } : null;
  };
}

/**
 * Valida se o valor tem no máximo N casas decimais
 */
export function maxDecimalsValidator(maxDecimals: number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (!control.value) {
      return null;
    }

    const value = control.value.toString();
    const decimals = value.split('.')[1];

    if (decimals && decimals.length > maxDecimals) {
      return { maxDecimals: { maxDecimals, actualDecimals: decimals.length } };
    }

    return null;
  };
}

/**
 * Valida se a data está dentro de um intervalo
 */
export function dateRangeValidator(minDate?: Date, maxDate?: Date): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (!control.value) {
      return null;
    }

    const selectedDate = new Date(control.value);

    if (minDate && selectedDate < minDate) {
      return { minDate: true };
    }

    if (maxDate && selectedDate > maxDate) {
      return { maxDate: true };
    }

    return null;
  };
}
