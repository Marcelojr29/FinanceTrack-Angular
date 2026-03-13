import { Directive, ElementRef, HostListener, Input } from '@angular/core';

@Directive({
  selector: '[appNumberOnly]'
})
export class NumberOnlyDirective {
  @Input() allowDecimal: boolean = true;
  @Input() allowNegative: boolean = false;
  @Input() maxDecimals: number = 2;

  private regex!: RegExp;
  private specialKeys: string[] = ['Backspace', 'Tab', 'End', 'Home', 'ArrowLeft', 'ArrowRight', 'Delete'];

  constructor(private el: ElementRef) {
    this.updateRegex();
  }

  @Input()
  set appNumberOnly(config: { allowDecimal?: boolean; allowNegative?: boolean; maxDecimals?: number }) {
    if (config) {
      this.allowDecimal = config.allowDecimal ?? this.allowDecimal;
      this.allowNegative = config.allowNegative ?? this.allowNegative;
      this.maxDecimals = config.maxDecimals ?? this.maxDecimals;
      this.updateRegex();
    }
  }

  private updateRegex(): void {
    let pattern = '^[0-9';
    if (this.allowDecimal) {
      pattern += '\\.';
    }
    if (this.allowNegative) {
      pattern += '\\-';
    }
    pattern += ']*$';
    this.regex = new RegExp(pattern);
  }

  @HostListener('keydown', ['$event'])
  onKeyDown(event: KeyboardEvent): boolean {
    if (this.specialKeys.includes(event.key)) {
      return true;
    }

    if (this.allowDecimal && event.key === '.') {
      const currentValue: string = this.el.nativeElement.value;
      if (currentValue && currentValue.includes('.')) {
        event.preventDefault();
        return false;
      }
      return true;
    }

    if (this.allowNegative && event.key === '-') {
      const currentValue: string = this.el.nativeElement.value;
      if (currentValue && currentValue.includes('-')) {
        event.preventDefault();
        return false;
      }
      return true;
    }

    if (this.allowDecimal && this.maxDecimals > 0) {
      const currentValue: string = this.el.nativeElement.value;
      const decimalIndex = currentValue.indexOf('.');

      if (decimalIndex !== -1) {
        const decimalPlaces = currentValue.length - decimalIndex - 1;
        if (decimalPlaces >= this.maxDecimals && !isNaN(Number(event.key))) {
          event.preventDefault();
          return false;
        }
      }
    }

    const newValue = (this.el.nativeElement.value + event.key);
    if (!this.regex.test(newValue)) {
      event.preventDefault();
      return false;
    }

    return true;
  }

  @HostListener('paste', ['$event'])
  onPaste(event: ClipboardEvent): void {
    event.preventDefault();
    const pastedInput: string = event.clipboardData?.getData('text/plain') || '';

    if (this.regex.test(pastedInput)) {
      document.execCommand('insertText', false, pastedInput);
    }
  }
}
