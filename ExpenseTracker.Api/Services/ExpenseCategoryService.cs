using Microsoft.EntityFrameworkCore;
using ExpenseTracker.Api.Data;
using ExpenseTracker.Api.DTOs;
using ExpenseTracker.Api.Models;

namespace ExpenseTracker.Api.Services
{
    public class ExpenseCategoryService : IExpenseCategoryService
    {
        private readonly ExpenseTrackerContext _context;

        public ExpenseCategoryService(ExpenseTrackerContext context)
        {
            _context = context;
        }

        public async Task<IEnumerable<ExpenseCategoryDto>> GetAllCategoriesAsync()
        {
            var categories = await _context.ExpenseCategories.ToListAsync();

            return categories.Select(c => new ExpenseCategoryDto
            {
                Id = c.Id,
                Name = c.Name,
                Description = c.Description
            });
        }
    }
}