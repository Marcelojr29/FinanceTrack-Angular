import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'brCurrency'
})
export class BrCurrencyPipe implements PipeTransform {

  transform(value: number | null | undefined, showSymbol: boolean = true): string {
    if (value === null || value === undefined) return '';
    
    const formatter = new Intl.NumberFormat('pt-BR', {
      style: showSymbol ? 'currency' : 'decimal',
      currency: 'BRL',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    });

    return formatter.format(value);
  }

}
