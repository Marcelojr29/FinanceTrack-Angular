import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-empty-state',
  template: `
    <div class="empty-state">
      <mat-icon class="empty-icon">{{ icon }}</mat-icon>
      <h3 class="empty-title">{{ title }}</h3>
      <p class="empty-message">{{ message }}</p>
      <button *ngIf="actionLabel && actionCallback"
              mat-raised-button
              color="primary"
              (click)="onAction()">
        <mat-icon>{{ actionIcon }}</mat-icon>
        {{ actionLabel }}
      </button>
    </div>
  `,
  styles: [`
    .empty-state {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 60px 20px;
      text-align: center;
      min-height: 300px;
    }

    .empty-icon {
      font-size: 64px;
      width: 64px;
      height: 64px;
      color: #bdbdbd;
      margin-bottom: 16px;
    }

    .empty-title {
      color: #424242;
      margin: 16px 0 8px;
      font-size: 20px;
      font-weight: 500;
    }

    .empty-message {
      color: #757575;
      margin: 0 0 24px;
      max-width: 400px;
      line-height: 1.5;
    }

    button {
      margin-top: 8px;
    }

    button mat-icon {
      margin-right: 8px;
    }
  `]
})
export class EmptyStateComponent {
  @Input() icon: string = 'inbox';
  @Input() title: string = 'Nenhum dado disponível';
  @Input() message: string = 'Não há informações para exibir no momento.';
  @Input() actionLabel?: string;
  @Input() actionIcon: string = 'add';
  @Input() actionCallback?: () => void;

  onAction(): void {
    if (this.actionCallback) {
      this.actionCallback();
    }
  }
}
