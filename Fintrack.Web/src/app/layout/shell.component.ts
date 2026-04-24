import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  Router,
  RouterLink,
  RouterLinkActive,
  RouterOutlet,
} from '@angular/router';
import { ApiService } from '../services/api.service';
import { AuthService } from '../services/auth.service';
import { ExpenseCategory } from '../models';

@Component({
  selector: 'app-shell',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
  ],
  templateUrl: './shell.component.html',
  styleUrl: './shell.component.scss',
})
export class ShellComponent {
  now = new Date();
  monthLabel = this.now.toLocaleDateString('tr-TR', {
    month: 'long',
    year: 'numeric',
  });
  showIncomeModal = false;
  categories: ExpenseCategory[] = [];

  newIncome = { amount: 0, date: '', description: '' };

  constructor(
    private api: ApiService,
    private auth: AuthService,
    private router: Router
  ) {
    this.newIncome.date = this.now.toISOString().slice(0, 10);
  }

  get userInitials(): string {
    const u = this.auth.getUser();
    return u?.email?.substring(0, 2).toUpperCase() || 'U';
  }

  get userEmail(): string {
    return this.auth.getUser()?.email || '';
  }

  openIncomeModal() {
    this.showIncomeModal = true;
  }

  incomeError = '';

  addIncome() {
    if (!this.newIncome.amount) return;
    this.incomeError = '';
    this.api.addIncome(this.newIncome).subscribe({
      next: () => {
        this.showIncomeModal = false;
        this.newIncome = {
          amount: 0,
          date: this.now.toISOString().slice(0, 10),
          description: '',
        };
        const url = this.router.url;
        this.router
          .navigateByUrl('/', { skipLocationChange: true })
          .then(() => {
            this.router.navigateByUrl(url);
          });
      },
      error: (err) => {
        if (err.status === 401) {
          this.incomeError = 'Oturum süresi dolmuş. Lütfen tekrar giriş yapın.';
        } else {
          this.incomeError = err.error?.message || 'Gelir eklenirken bir hata oluştu.';
        }
      },
    });
  }

  logout() {
    this.auth.logout();
  }
}
