import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DashboardComponent } from './features/dashboard/dashboard/dashboard.component';
import { TransactionListComponent } from './features/transactions/transaction-list/transaction-list.component';
import { TransactionFormComponent } from './features/transactions/transaction-form/transaction-form.component';
import { LoginComponent } from './features/auth/login/login.component';
import { ReportsComponent } from './features/reports/reports.component';
import { GoalsComponent } from './features/goals/goals.component';
import { ProfileComponent } from './features/profile/profile.component';
import { SettingsComponent } from './features/settings/settings.component';
import { FinanceGuard } from './core/guards/finance.guard';
import { AuthGuard } from './core/guards/auth.guard';
import { animation } from '@angular/animations';

const routes: Routes = [
  {
    path: '',
    redirectTo: '/dashboard',
    pathMatch: 'full'
  },
  {
    path: 'login',
    component: LoginComponent,
    data: { animation: 'LoginPage' }
  },
  {
    path: 'dashboard',
    component: DashboardComponent,
    data: { animation: 'DashboardPage' },
    canActivate: [AuthGuard]
  },
  {
    path: 'transactions',
    component: TransactionListComponent,
    data: { animation: 'TransactionsPage' },
    canActivate: [AuthGuard]
  },
  {
    path: 'transactions/new',
    component: TransactionFormComponent,
    data: { animation: 'TransactionFormPage', mode: 'new' },
    canActivate: [AuthGuard]
  },
  {
    path: 'transactions/edit/:id',
    component: TransactionFormComponent,
    data: { animation: 'TransactionFormPage', mode: 'edit' },
    canActivate: [AuthGuard, FinanceGuard]
  },
  {
    path: 'reports',
    component: ReportsComponent,
    data: { animation: 'ReportsPage' },
    canActivate: [AuthGuard]
  },
  {
    path: 'goals',
    component: GoalsComponent,
    data: { animation: 'GoalsPage' },
    canActivate: [AuthGuard]
  },
  {
    path: 'profile',
    component: ProfileComponent,
    data: { animation: 'ProfilePage' },
    canActivate: [AuthGuard]
  },
  {
    path: 'settings',
    component: SettingsComponent,
    data: { animation: 'SettingsPage' },
    canActivate: [AuthGuard]
  },
  {
    path: '**',
    redirectTo: '/dashboard'
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
