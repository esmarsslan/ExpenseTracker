using ExpenseTracker.Api.Data;
using ExpenseTracker.Api.DTOs;
using ExpenseTracker.Api.Models;
using Microsoft.EntityFrameworkCore;

namespace ExpenseTracker.Api.Services
{
    public class IncomeService : IIncomeService
    {
        private readonly ExpenseTrackerContext _context;

        public IncomeService(ExpenseTrackerContext context)
        {
            _context = context;
        }

        public async Task<IncomeDto> AddIncomeAsync(int userId, CreateIncomeDto dto)
        {
            var income = new Income
            {
                UserId = userId,
                Amount = dto.Amount,
                Date = DateTimeNormalization.ToUtc(dto.Date),
                Description = dto.Description
            };

            _context.Incomes.Add(income);
            await _context.SaveChangesAsync();

            return new IncomeDto
            {
                Id = income.Id,
                Amount = income.Amount,
                Date = income.Date,
                Description = income.Description
            };
        }

        public async Task<IEnumerable<IncomeDto>> GetUserIncomesAsync(int userId, int year, int month)
        {
            var incomes = await _context.Incomes
                .Where(i => i.UserId == userId && i.Date.Year == year && i.Date.Month == month)
                .OrderByDescending(i => i.Date)
                .ToListAsync();

            return incomes.Select(i => new IncomeDto
            {
                Id = i.Id,
                Amount = i.Amount,
                Date = i.Date,
                Description = i.Description
            });
        }

        public async Task<decimal> GetMonthlyTotalAsync(int userId, int year, int month)
        {
            return await _context.Incomes
                .Where(i => i.UserId == userId && i.Date.Year == year && i.Date.Month == month)
                .SumAsync(i => i.Amount);
        }
    }
}