using ExpenseTracker.Api.DTOs;

namespace ExpenseTracker.Api.Services
{
    public interface IIncomeService
    {
        Task<IncomeDto> AddIncomeAsync(int userId, CreateIncomeDto dto);
        Task<IEnumerable<IncomeDto>> GetUserIncomesAsync(int userId, int year, int month);
        Task<decimal> GetMonthlyTotalAsync(int userId, int year, int month);
    }
}