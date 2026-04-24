import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import {
  LoginRequest, LoginResponse, RegisterRequest,
  Income, CreateIncome,
  Expense, CreateExpense, UpdateExpense,
  ExpenseCategory, MonthlySummary
} from '../models';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private readonly base = 'http://localhost:5264/api';

  constructor(private http: HttpClient) {}

  // Auth
  login(data: LoginRequest): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.base}/auth/login`, data);
  }

  register(data: RegisterRequest): Observable<{ message: string; userId: number }> {
    return this.http.post<{ message: string; userId: number }>(`${this.base}/auth/register`, data);
  }

  // Income
  getIncomes(year: number, month: number): Observable<Income[]> {
    return this.http.get<Income[]>(`${this.base}/income/${year}/${month}`);
  }

  addIncome(data: CreateIncome): Observable<Income> {
    return this.http.post<Income>(`${this.base}/income`, data);
  }

  getIncomeTotal(year: number, month: number): Observable<{ total: number }> {
    return this.http.get<{ total: number }>(`${this.base}/income/total/${year}/${month}`);
  }

  // Expense
  getExpenses(year: number, month: number): Observable<Expense[]> {
    return this.http.get<Expense[]>(`${this.base}/expense/${year}/${month}`);
  }

  addExpense(data: CreateExpense): Observable<Expense> {
    return this.http.post<Expense>(`${this.base}/expense`, data);
  }

  updateExpense(id: number, data: UpdateExpense): Observable<Expense> {
    return this.http.put<Expense>(`${this.base}/expense/${id}`, data);
  }

  deleteExpense(id: number): Observable<void> {
    return this.http.delete<void>(`${this.base}/expense/${id}`);
  }

  getExpenseTotal(year: number, month: number): Observable<{ total: number }> {
    return this.http.get<{ total: number }>(`${this.base}/expense/total/${year}/${month}`);
  }

  getCategoryBreakdown(year: number, month: number): Observable<{ [key: string]: number }> {
    return this.http.get<{ [key: string]: number }>(`${this.base}/expense/breakdown/${year}/${month}`);
  }

  // Categories
  getCategories(): Observable<ExpenseCategory[]> {
    return this.http.get<ExpenseCategory[]>(`${this.base}/category`);
  }

  // Reports
  getMonthlySummary(year: number, month: number): Observable<MonthlySummary> {
    return this.http.get<MonthlySummary>(`${this.base}/reports/monthly-summary/${year}/${month}`);
  }
}
