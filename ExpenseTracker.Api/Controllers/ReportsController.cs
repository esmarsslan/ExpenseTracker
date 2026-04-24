using ExpenseTracker.Api.DTOs;
using ExpenseTracker.Api.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace ExpenseTracker.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class ReportsController : ControllerBase
    {
        private readonly IIncomeService _incomeService;
        private readonly IExpenseService _expenseService;

        public ReportsController(IIncomeService incomeService, IExpenseService expenseService)
        {
            _incomeService = incomeService;
            _expenseService = expenseService;
        }

        private int GetUserId()
        {
            return int.Parse(User.FindFirst(ClaimTypes.NameIdentifier).Value);
        }

        [HttpGet("monthly-summary/{year:int}/{month:int}")]
        public async Task<IActionResult> GetMonthlySummary(int year, int month)
        {
            if (month < 1 || month > 12)
            {
                return BadRequest(new { message = "Month must be between 1 and 12." });
            }

            var userId = GetUserId();
            var totalIncome = await _incomeService.GetMonthlyTotalAsync(userId, year, month);
            var totalExpense = await _expenseService.GetMonthlyTotalAsync(userId, year, month);
            var breakdown = await _expenseService.GetCategoryBreakdownAsync(userId, year, month);

            var summary = new MonthlySummaryDto
            {
                TotalIncome = totalIncome,
                TotalExpense = totalExpense,
                CategoryBreakdown = breakdown
            };

            return Ok(summary);
        }
    }
}
