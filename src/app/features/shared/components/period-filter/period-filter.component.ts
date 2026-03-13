import { Component, EventEmitter, Input, Output } from '@angular/core';
import moment from 'moment';

export interface Period {
  startDate: Date;
  endDate: Date;
  label: string;
}

@Component({
  selector: 'app-period-filter',
  templateUrl: './period-filter.component.html',
  styleUrls: ['./period-filter.component.scss']
})
export class PeriodFilterComponent {
  @Input() startDate: Date = moment().startOf('month').toDate();
  @Input() endDate: Date = moment().endOf('month').toDate();
  @Output() periodChange = new EventEmitter<Period>();

  periods = [
    { value: 'currentMonth', label: 'Mês Atual' },
    { value: 'lastMonth', label: 'Mês Passado' },
    { value: 'last3Months', label: 'Últimos 3 Meses' },
    { value: 'currentYear', label: 'Ano Atual' },
    { value: 'lastYear', label: 'Ano Passado' },
    { value: 'custom', label: 'Personalizado' }
  ];

  selectedPeriod = 'currentMonth';
  showCustomRange = false;

  onPeriodChange(periodValue: string): void {
    const today = moment();
    let start: moment.Moment;
    let end: moment.Moment = moment();

    switch (periodValue) {
      case 'currentMonth':
        start = moment().startOf('month');
        end = moment().endOf('month');
        this.showCustomRange = false;
        break;
      case 'lastMonth':
        start = moment().subtract(1, 'month').startOf('month');
        end = moment().subtract(1, 'month').endOf('month');
        this.showCustomRange = false;
        break;
      case 'last3Months':
        start = moment().subtract(3, 'month').startOf('month');
        end = moment().endOf('month');
        this.showCustomRange = false;
        break;
      case 'currentYear':
        start = moment().startOf('year');
        end = moment().endOf('year');
        this.showCustomRange = false;
        break;
      case 'lastYear':
        start = moment().subtract(1, 'year').startOf('year');
        end = moment().subtract(1, 'year').endOf('year');
        this.showCustomRange = false;
        break;
      case 'custom':
        this.showCustomRange = true;
        return;
      default:
        return;
    }

    this.startDate = start.toDate();
    this.endDate = end.toDate();
    this.emitPeriod();
  }

  onCustomDateChange(): void {
    if (this.startDate && this.endDate) {
      this.emitPeriod();
    }
  }

  private emitPeriod(): void {
    this.periodChange.emit({
      startDate: this.startDate,
      endDate: this.endDate,
      label: this.getPeriodLabel()
    });
  }

  private getPeriodLabel(): string {
    if (this.selectedPeriod === 'custom') {
      return `${moment(this.startDate).format('DD/MM/YYYY')} - ${moment(this.endDate).format('DD/MM/YYYY')}`;
    }
    const period = this.periods.find(p => p.value === this.selectedPeriod);
    return period ? period.label : 'Período personalizado';
  }
}
