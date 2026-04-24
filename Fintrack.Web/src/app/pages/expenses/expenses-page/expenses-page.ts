import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../../services/api.service';
import { Expense, ExpenseCategory } from '../../../models';

@Component({
  selector: 'app-expenses-page',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './expenses-page.html',
  styleUrl: './expenses-page.scss'
})
export class ExpensesPage implements OnInit {
  expenses: Expense[] = [];
  categories: ExpenseCategory[] = [];
  showForm = false;

  currentYear: number;
  currentMonth: number;

  searchTerm = '';
  filterCategoryId = 0;

  currentPage = 1;
  pageSize = 8;

  newExpense = { categoryId: 0, amount: 0, date: '', description: '' };
  formErrors: { [key: string]: string } = {};

  editingExpense: Expense | null = null;
  editForm = { categoryId: 0, amount: 0, date: '', description: '' };
  editFormErrors: { [key: string]: string } = {};

  deleteTarget: Expense | null = null;

  private readonly categoryColors: { [key: string]: string } = {
    'Yemek': '#22c55e',
    'Ulaşım': '#3b82f6',
    'Kira': '#ef4444',
    'Faturalar': '#eab308',
    'Eğlence': '#a855f7',
    'Diğer': '#6b7280'
  };

  constructor(private api: ApiService) {
    const now = new Date();
    this.currentYear = now.getFullYear();
    this.currentMonth = now.getMonth() + 1;
  }

  ngOnInit() {
    this.newExpense.date = this.todayISO;
    this.loadExpenses();
    this.api.getCategories().subscribe(c => this.categories = c);
  }

  get todayISO(): string {
    return new Date().toISOString().slice(0, 10);
  }

  get monthLabel(): string {
    const date = new Date(this.currentYear, this.currentMonth - 1);
    return date.toLocaleDateString('tr-TR', { month: 'long', year: 'numeric' });
  }

  prevMonth() {
    this.currentMonth--;
    if (this.currentMonth < 1) {
      this.currentMonth = 12;
      this.currentYear--;
    }
    this.currentPage = 1;
    this.loadExpenses();
  }

  nextMonth() {
    this.currentMonth++;
    if (this.currentMonth > 12) {
      this.currentMonth = 1;
      this.currentYear++;
    }
    this.currentPage = 1;
    this.loadExpenses();
  }

  loadExpenses() {
    this.api.getExpenses(this.currentYear, this.currentMonth).subscribe(e => this.expenses = e);
  }

  get filteredExpenses(): Expense[] {
    let result = this.expenses;
    if (this.searchTerm.trim()) {
      const term = this.searchTerm.toLowerCase();
      result = result.filter(e =>
        e.description.toLowerCase().includes(term) ||
        e.categoryName.toLowerCase().includes(term)
      );
    }
    if (this.filterCategoryId) {
      result = result.filter(e => e.categoryId === +this.filterCategoryId);
    }
    return result;
  }

  get paginatedExpenses(): Expense[] {
    const start = (this.currentPage - 1) * this.pageSize;
    return this.filteredExpenses.slice(start, start + this.pageSize);
  }

  get totalPages(): number {
    return Math.max(1, Math.ceil(this.filteredExpenses.length / this.pageSize));
  }

  get pageNumbers(): number[] {
    const pages: number[] = [];
    for (let i = 1; i <= this.totalPages; i++) pages.push(i);
    return pages;
  }

  goToPage(page: number) {
    if (page >= 1 && page <= this.totalPages) this.currentPage = page;
  }

  onSearchOrFilterChange() {
    this.currentPage = 1;
  }

  get total(): number {
    return this.expenses.reduce((sum, e) => sum + e.amount, 0);
  }

  get filteredTotal(): number {
    return this.filteredExpenses.reduce((sum, e) => sum + e.amount, 0);
  }

  get topCategory(): string {
    if (!this.expenses.length) return '-';
    const map: { [key: string]: number } = {};
    this.expenses.forEach(e => map[e.categoryName] = (map[e.categoryName] || 0) + e.amount);
    return Object.entries(map).sort((a, b) => b[1] - a[1])[0][0];
  }

  get dailyAverage(): number {
    if (!this.expenses.length) return 0;
    const daysInMonth = new Date(this.currentYear, this.currentMonth, 0).getDate();
    return this.total / daysInMonth;
  }

  getCategoryColor(name: string): string {
    return this.categoryColors[name] || '#6b7280';
  }

  // Form validation
  validateNewExpense(): boolean {
    this.formErrors = {};
    if (!this.newExpense.description.trim()) this.formErrors['description'] = 'Açıklama zorunludur';
    if (!this.newExpense.categoryId || this.newExpense.categoryId === 0) this.formErrors['categoryId'] = 'Kategori seçiniz';
    if (!this.newExpense.amount || this.newExpense.amount <= 0) this.formErrors['amount'] = 'Geçerli bir tutar giriniz';
    if (!this.newExpense.date) this.formErrors['date'] = 'Tarih seçiniz';
    return Object.keys(this.formErrors).length === 0;
  }

  validateEditForm(): boolean {
    this.editFormErrors = {};
    if (!this.editForm.description.trim()) this.editFormErrors['description'] = 'Açıklama zorunludur';
    if (!this.editForm.categoryId || this.editForm.categoryId === 0) this.editFormErrors['categoryId'] = 'Kategori seçiniz';
    if (!this.editForm.amount || this.editForm.amount <= 0) this.editFormErrors['amount'] = 'Geçerli bir tutar giriniz';
    if (!this.editForm.date) this.editFormErrors['date'] = 'Tarih seçiniz';
    return Object.keys(this.editFormErrors).length === 0;
  }

  addExpense() {
    if (!this.validateNewExpense()) return;
    this.api.addExpense(this.newExpense).subscribe({
      next: () => {
        this.showForm = false;
        this.newExpense = { categoryId: 0, amount: 0, date: this.todayISO, description: '' };
        this.formErrors = {};
        this.loadExpenses();
      }
    });
  }

  startEdit(expense: Expense) {
    this.editingExpense = expense;
    this.editFormErrors = {};
    this.editForm = {
      categoryId: expense.categoryId,
      amount: expense.amount,
      date: new Date(expense.date).toISOString().slice(0, 10),
      description: expense.description
    };
  }

  cancelEdit() {
    this.editingExpense = null;
    this.editFormErrors = {};
  }

  saveEdit() {
    if (!this.editingExpense || !this.validateEditForm()) return;
    this.api.updateExpense(this.editingExpense.id, this.editForm).subscribe({
      next: () => {
        this.editingExpense = null;
        this.editFormErrors = {};
        this.loadExpenses();
      }
    });
  }

  confirmDelete(expense: Expense) {
    this.deleteTarget = expense;
  }

  cancelDelete() {
    this.deleteTarget = null;
  }

  deleteExpense() {
    if (!this.deleteTarget) return;
    this.api.deleteExpense(this.deleteTarget.id).subscribe({
      next: () => {
        this.deleteTarget = null;
        this.loadExpenses();
      }
    });
  }

  exportCSV() {
    const data = this.filteredExpenses;
    if (!data.length) return;

    const header = 'Açıklama,Kategori,Tarih,Tutar\n';
    const rows = data.map(e => {
      const date = new Date(e.date).toLocaleDateString('tr-TR');
      return `"${e.description}","${e.categoryName}","${date}",${e.amount}`;
    }).join('\n');

    const bom = '\uFEFF';
    const blob = new Blob([bom + header + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `harcamalar_${this.currentYear}_${this.currentMonth}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }
}
