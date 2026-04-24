using ExpenseTracker.Api.DTOs;

namespace ExpenseTracker.Api.Services
{
    public interface IExpenseService
    {
        Task<ExpenseDto> AddExpenseAsync(int userId, CreateExpenseDto dto);
        Task<ExpenseDto> UpdateExpenseAsync(int userId, int expenseId, UpdateExpenseDto dto);
        Task<bool> DeleteExpenseAsync(int userId, int expenseId);
        Task<IEnumerable<ExpenseDto>> GetUserExpensesAsync(int userId, int year, int month);
        Task<decimal> GetMonthlyTotalAsync(int userId, int year, int month);
        Task<Dictionary<string, decimal>> GetCategoryBreakdownAsync(int userId, int year, int month);
    }
}