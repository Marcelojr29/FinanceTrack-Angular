import { Pipe, PipeTransform } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

/**
 * Pipe que eu criei pra sanitizar HTML do usuário
 * Remove scripts, iframes e outros trequinhos perigosos antes de renderizar
 * 
 * Como usar: {{ textoDoUsuario | safeHtml }}
 * 
 * Obs: Só uso isso quando realmente preciso renderizar HTML.
 * O ideal mesmo é validar tudo no backend antes
 */
@Pipe({
  name: 'safeHtml'
})
export class SafeHtmlPipe implements PipeTransform {
  constructor(private sanitizer: DomSanitizer) {}

  transform(value: string): SafeHtml {
    // Tiro os scripts, iframes e event handlers inline
    // Mas deixo as tags básicas de formatação tipo <b>, <i>, etc
    const sanitized = value
      .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
      .replace(/<iframe\b[^<]*(?:(?!<\/iframe>)<[^<]*)*<\/iframe>/gi, '')
      .replace(/javascript:/gi, '')
      .replace(/on\w+\s*=/gi, '');
    
    return this.sanitizer.sanitize(1, sanitized) || '';
  }
}
