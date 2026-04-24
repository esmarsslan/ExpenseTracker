import { Routes } from '@angular/router';
import { ShellComponent } from './layout/shell.component';
import { DashboardPage } from './pages/dashboard/dashboard-page/dashboard-page';
import { ExpensesPage } from './pages/expenses/expenses-page/expenses-page';
import { ReportsPage } from './pages/reports/reports-page/reports-page';
import { LoginPage } from './pages/login/login-page';
import { RegisterPage } from './pages/register/register-page';
import { authGuard } from './services/auth.guard';

export const routes: Routes = [
  { path: 'login', component: LoginPage },
  { path: 'register', component: RegisterPage },
  {
    path: '',
    component: ShellComponent,
    canActivate: [authGuard],
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
      { path: 'dashboard', component: DashboardPage },
      { path: 'expenses', component: ExpensesPage },
      { path: 'reports', component: ReportsPage }
    ]
  }
];