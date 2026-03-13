import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private darkModeSubject = new BehaviorSubject<boolean>(this.getDarkModeSetting());
  public darkMode$: Observable<boolean> = this.darkModeSubject.asObservable();

  constructor() {
    this.applyTheme(this.darkModeSubject.value);
  }

  /**
   * Alterna entre modo claro e escuro
   */
  toggleDarkMode(): void {
    const newValue = !this.darkModeSubject.value;
    this.darkModeSubject.next(newValue);
    this.saveDarkModeSetting(newValue);
    this.applyTheme(newValue);
  }

  /**
   * Obtém o estado atual do modo escuro
   */
  isDarkMode(): boolean {
    return this.darkModeSubject.value;
  }

  /**
   * Define o modo escuro
   */
  setDarkMode(isDark: boolean): void {
    this.darkModeSubject.next(isDark);
    this.saveDarkModeSetting(isDark);
    this.applyTheme(isDark);
  }

  /**
   * Aplica o tema no documento
   */
  private applyTheme(isDark: boolean): void {
    const body = document.body;
    if (isDark) {
      body.classList.add('dark-theme');
    } else {
      body.classList.remove('dark-theme');
    }
  }

  /**
   * Lê a preferência de tema salva no localStorage
   */
  private getDarkModeSetting(): boolean {
    const savedSetting = localStorage.getItem('darkMode');
    if (savedSetting !== null) {
      return savedSetting === 'true';
    }

    // Se não tem nada salvo, uso a preferência do sistema operacional
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  }

  /**
   * Salva no localStorage qual tema o usuário escolheu
   */
  private saveDarkModeSetting(isDark: boolean): void {
    localStorage.setItem('darkMode', isDark.toString());
  }
}
