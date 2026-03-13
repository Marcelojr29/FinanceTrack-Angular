import { Component, OnInit, OnDestroy } from '@angular/core';
import { Subject, takeUntil } from 'rxjs';
import { DashboardService } from '../../../core/services/dashboard.service';
import { DashboardSummary } from 'src/app/core/models/dashboard.model';
import { CategoryService } from '../../../core/services/category.service';
import { Category } from '../../../core/models/category.model';
import { ChartConfiguration, ChartData, ChartType } from 'chart.js';
import { APP_CONSTANTS } from 'src/app/core/constants/app.constants';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();

  summary: DashboardSummary | null = null;
  loading = true;
  currentDate = new Date();
  categories: Category[] = [];

  // Configuração do gráfico de pizza que mostra gastos por categoria
  pieChartOptions: ChartConfiguration['options'] = {
    responsive: true,
    plugins: {
      legend: {
        display: true,
        position: 'bottom'
      }
    }
  };

  pieChartData: ChartData<'pie', number[], string | string[]> = {
    labels: [],
    datasets: [{
      data: [],
      backgroundColor: []
    }]
  };

  // Gráfico de barras pra comparar receitas vs despesas por mês
  barChartOptions: ChartConfiguration['options'] = {
    responsive: true,
    plugins: {
      legend: {
        display: true,
        position: 'top'
      }
    },
    scales: {
      y: {
        beginAtZero: true
      }
    }
  };

  barChartData: ChartData<'bar'> = {
    labels: [],
    datasets: [
      { data: [], label: 'Receitas', backgroundColor: '#4CAF50' },
      { data: [], label: 'Despesas', backgroundColor: '#F44336' }
    ]
  };

  chartType: ChartType = 'pie';

  constructor(
    private dashboardService: DashboardService,
    private categoryService: CategoryService
  ) {}

  ngOnInit(): void {
    this.loadCategories();
    this.loadDashboard();
  }

  loadCategories(): void {
    this.categoryService.getCategories()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (categories) => {
          this.categories = categories;
        },
        error: (error) => {
          console.error('Erro ao carregar categorias', error);
        }
      })
  }

  loadDashboard(): void {
    this.loading = true;
    this.dashboardService.getDashboardSummary()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (summary) => {
          this.summary = summary;
          this.updateCharts(summary);
          this.loading = false;
        },
        error: (error) => {
          console.error('Erro ao carregar dashboard:', error);
          this.loading = false;
        }
      });
  }

  getCategoryColor(categoryId: string): string {
    const category = this.categories.find(c => c.id === categoryId);
    return category ? category.color : '#999';
  }

  getCategoryIcon(categoryId: string): string {
    const category = this.categories.find(c => c.id === categoryId);
    return category ? category.icon : 'help_outline';
  }

  getCategoryName(categoryId: string): string {
    const category = this.categories.find(c => c.id === categoryId);
    return category ? category.name : 'Sem categoria';
  }

  updateCharts(summary: DashboardSummary): void {
    this.pieChartData = {
      labels: summary.categoryBreakdown.map(item => item.category.name),
      datasets: [{
        data: summary.categoryBreakdown.map(item => item.total),
        backgroundColor: summary.categoryBreakdown.map(item => item.category.color)
      }]
    };

    this.barChartData = {
      labels: summary.monthlyComparison.map(item => item.month),
      datasets: [
        {
          data: summary.monthlyComparison.map(item => item.income),
          label: 'Receitas',
          backgroundColor: '#4CAF50'
        },
        {
          data: summary.monthlyComparison.map(item => item.expense),
          label: 'Despesas',
          backgroundColor: '#F44336'
        }
      ]
    };
  }

  getAmountClass(amount: number): string {
    if (amount > 0) return 'positive';
    if (amount < 0) return 'negative';
    return 'neutral';
  }

  trackByTransactionId(index: number, transaction: any): string {
    return transaction.id || index;
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
