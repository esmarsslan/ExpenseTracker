using ExpenseTracker.Api.Data;
using ExpenseTracker.Api.DTOs;
using ExpenseTracker.Api.Models;
using Microsoft.EntityFrameworkCore;

namespace ExpenseTracker.Api.Services
{
    public class ExpenseService : IExpenseService
    {
        private readonly ExpenseTrackerContext _context;

        public ExpenseService(ExpenseTrackerContext context)
        {
            _context = context;
        }

        public async Task<ExpenseDto> AddExpenseAsync(int userId, CreateExpenseDto dto)
        {
            var expense = new Expense
            {
                UserId = userId,
                CategoryId = dto.CategoryId,
                Amount = dto.Amount,
                Date = DateTimeNormalization.ToUtc(dto.Date),
                Description = dto.Description
            };

            _context.Expenses.Add(expense);
            await _context.SaveChangesAsync();

            var category = await _context.ExpenseCategories.FindAsync(dto.CategoryId);

            return new ExpenseDto
            {
                Id = expense.Id,
                CategoryId = expense.CategoryId,
                CategoryName = category?.Name,
                Amount = expense.Amount,
                Date = expense.Date,
                Description = expense.Description
            };
        }

        public async Task<ExpenseDto> UpdateExpenseAsync(int userId, int expenseId, UpdateExpenseDto dto)
        {
            var expense = await _context.Expenses
                .FirstOrDefaultAsync(e => e.Id == expenseId && e.UserId == userId);

            if (expense == null)
                throw new Exception("Harcama bulunamadı.");

            expense.CategoryId = dto.CategoryId;
            expense.Amount = dto.Amount;
            expense.Date = DateTimeNormalization.ToUtc(dto.Date);
            expense.Description = dto.Description;

            await _context.SaveChangesAsync();

            var category = await _context.ExpenseCategories.FindAsync(dto.CategoryId);

            return new ExpenseDto
            {
                Id = expense.Id,
                CategoryId = expense.CategoryId,
                CategoryName = category?.Name,
                Amount = expense.Amount,
                Date = expense.Date,
                Description = expense.Description
            };
        }

        public async Task<bool> DeleteExpenseAsync(int userId, int expenseId)
        {
            var expense = await _context.Expenses
                .FirstOrDefaultAsync(e => e.Id == expenseId && e.UserId == userId);

            if (expense == null)
                return false;

            _context.Expenses.Remove(expense);
            await _context.SaveChangesAsync();
            return true;
        }

        public async Task<IEnumerable<ExpenseDto>> GetUserExpensesAsync(int userId, int year, int month)
        {
            var expenses = await _context.Expenses
                .Include(e => e.Category)
                .Where(e => e.UserId == userId && e.Date.Year == year && e.Date.Month == month)
                .OrderByDescending(e => e.Date)
                .ToListAsync();

            return expenses.Select(e => new ExpenseDto
            {
                Id = e.Id,
                CategoryId = e.CategoryId,
                CategoryName = e.Category.Name,
                Amount = e.Amount,
                Date = e.Date,
                Description = e.Description
            });
        }

        public async Task<decimal> GetMonthlyTotalAsync(int userId, int year, int month)
        {
            return await _context.Expenses
                .Where(e => e.UserId == userId && e.Date.Year == year && e.Date.Month == month)
                .SumAsync(e => e.Amount);
        }

        public async Task<Dictionary<string, decimal>> GetCategoryBreakdownAsync(int userId, int year, int month)
        {
            return await _context.Expenses
                .Include(e => e.Category)
                .Where(e => e.UserId == userId && e.Date.Year == year && e.Date.Month == month)
                .GroupBy(e => e.Category.Name)
                .Select(g => new { Category = g.Key, Total = g.Sum(e => e.Amount) })
                .ToDictionaryAsync(x => x.Category, x => x.Total);
        }
    }
}