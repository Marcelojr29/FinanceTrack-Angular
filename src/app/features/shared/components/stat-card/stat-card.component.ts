import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-stat-card',
  template: `
    <mat-card class="stat-card" [ngClass]="type">
      <mat-card-content>
        <div class="stat-header">
          <mat-icon class="stat-icon">{{ icon }}</mat-icon>
          <span class="stat-label">{{ label }}</span>
        </div>
        <div class="stat-value" [ngClass]="valueClass">
          {{ value }}
        </div>
        <div *ngIf="subtitle" class="stat-subtitle">
          {{ subtitle }}
        </div>
        <div *ngIf="trend !== undefined" class="stat-trend" [ngClass]="getTrendClass()">
          <mat-icon class="trend-icon">{{ getTrendIcon() }}</mat-icon>
          <span>{{ trend > 0 ? '+' : '' }}{{ trend }}%</span>
        </div>
      </mat-card-content>
    </mat-card>
  `,
  styles: [`
    .stat-card {
      height: 100%;
      transition: all 0.3s ease;
      cursor: pointer;
    }

    .stat-card:hover {
      transform: translateY(-4px);
      box-shadow: 0 8px 16px rgba(0, 0, 0, 0.1);
    }

    .stat-card.income {
      border-left: 4px solid #4CAF50;
    }

    .stat-card.expense {
      border-left: 4px solid #F44336;
    }

    .stat-card.balance {
      border-left: 4px solid #2196F3;
    }

    mat-card-content {
      padding: 20px !important;
    }

    .stat-header {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-bottom: 12px;
    }

    .stat-icon {
      color: #757575;
      font-size: 20px;
      width: 20px;
      height: 20px;
    }

    .stat-label {
      color: #757575;
      font-size: 14px;
      font-weight: 500;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .stat-value {
      font-size: 28px;
      font-weight: 600;
      margin: 8px 0;
      color: #212121;
    }

    .stat-value.positive {
      color: #4CAF50;
    }

    .stat-value.negative {
      color: #F44336;
    }

    .stat-value.neutral {
      color: #2196F3;
    }

    .stat-subtitle {
      font-size: 12px;
      color: #9E9E9E;
      margin-top: 4px;
    }

    .stat-trend {
      display: flex;
      align-items: center;
      gap: 4px;
      margin-top: 12px;
      font-size: 13px;
      font-weight: 600;
    }

    .stat-trend.up {
      color: #4CAF50;
    }

    .stat-trend.down {
      color: #F44336;
    }

    .stat-trend.stable {
      color: #FF9800;
    }

    .trend-icon {
      font-size: 16px;
      width: 16px;
      height: 16px;
    }
  `]
})
export class StatCardComponent {
  @Input() icon: string = 'analytics';
  @Input() label: string = '';
  @Input() value: string = '';
  @Input() valueClass: 'positive' | 'negative' | 'neutral' = 'neutral';
  @Input() subtitle?: string;
  @Input() trend?: number;
  @Input() type: 'income' | 'expense' | 'balance' | '' = '';

  getTrendClass(): string {
    if (this.trend === undefined || this.trend === 0) return 'stable';
    return this.trend > 0 ? 'up' : 'down';
  }

  getTrendIcon(): string {
    if (this.trend === undefined || this.trend === 0) return 'trending_flat';
    return this.trend > 0 ? 'trending_up' : 'trending_down';
  }
}
