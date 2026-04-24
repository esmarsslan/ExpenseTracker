import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { BaseChartDirective } from 'ng2-charts';
import { ChartData, ChartOptions } from 'chart.js';
import { ApiService } from '../../../services/api.service';
import { MonthlySummary } from '../../../models';

@Component({
  selector: 'app-reports-page',
  standalone: true,
  imports: [CommonModule, BaseChartDirective],
  templateUrl: './reports-page.html',
  styleUrl: './reports-page.scss'
})
export class ReportsPage implements OnInit {
  summary: MonthlySummary | null = null;
  now = new Date();

  // Donut chart
  donutData: ChartData<'doughnut'> = { labels: [], datasets: [{ data: [] }] };
  donutOptions: ChartOptions<'doughnut'> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'bottom', labels: { color: '#8d9ac0', padding: 16 } }
    }
  };

  // Bar chart
  barData: ChartData<'bar'> = { labels: ['Gelir', 'Gider'], datasets: [{ data: [0, 0] }] };
  barOptions: ChartOptions<'bar'> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
      x: { ticks: { color: '#8d9ac0' }, grid: { color: '#1d2744' } },
      y: { ticks: { color: '#8d9ac0' }, grid: { color: '#1d2744' } }
    }
  };

  constructor(private api: ApiService) {}

  ngOnInit() {
    const y = this.now.getFullYear();
    const m = this.now.getMonth() + 1;
    this.api.getMonthlySummary(y, m).subscribe(data => {
      this.summary = data;
      this.buildCharts(data);
    });
  }

  private buildCharts(data: MonthlySummary) {
    const colors = ['#6f63ff', '#27d6f5', '#16d5a6', '#ffbf47', '#ff5a87', '#a78bfa'];
    const entries = Object.entries(data.categoryBreakdown || {});
    this.donutData = {
      labels: entries.map(e => e[0]),
      datasets: [{
        data: entries.map(e => e[1]),
        backgroundColor: colors.slice(0, entries.length),
        borderWidth: 0
      }]
    };
    this.barData = {
      labels: ['Gelir', 'Gider'],
      datasets: [{
        data: [data.totalIncome, data.totalExpense],
        backgroundColor: ['#16d5a6', '#ff5a87'],
        borderRadius: 8,
        borderSkipped: false
      }]
    };
  }

  get savingsRate(): number {
    if (!this.summary || this.summary.totalIncome === 0) return 0;
    return (this.summary.balance / this.summary.totalIncome) * 100;
  }

  get dailyAvg(): number {
    if (!this.summary) return 0;
    const daysInMonth = new Date(this.now.getFullYear(), this.now.getMonth() + 1, 0).getDate();
    return this.summary.totalExpense / daysInMonth;
  }
}