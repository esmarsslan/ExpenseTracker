import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { ApiService } from '../../../services/api.service';
import { MonthlySummary } from '../../../models';

@Component({
  selector: 'app-dashboard-page',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard-page.html',
  styleUrl: './dashboard-page.scss'
})
export class DashboardPage implements OnInit {
  summary: MonthlySummary | null = null;
  topCategory = '';
  now = new Date();

  constructor(private api: ApiService) {}

  ngOnInit() {
    this.loadData();
  }

  loadData() {
    const y = this.now.getFullYear();
    const m = this.now.getMonth() + 1;
    this.api.getMonthlySummary(y, m).subscribe({
      next: (data) => {
        this.summary = data;
        const entries = Object.entries(data.categoryBreakdown || {});
        if (entries.length) {
          entries.sort((a, b) => b[1] - a[1]);
          this.topCategory = entries[0][0];
        }
      },
      error: () => {
        this.summary = { totalIncome: 0, totalExpense: 0, balance: 0, categoryBreakdown: {} };
      }
    });
  }
}