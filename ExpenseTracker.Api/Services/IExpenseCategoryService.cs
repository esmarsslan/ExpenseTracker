using ExpenseTracker.Api.DTOs;

namespace ExpenseTracker.Api.Services
{
    public interface IExpenseCategoryService
    {
        Task<IEnumerable<ExpenseCategoryDto>> GetAllCategoriesAsync();
    }
}