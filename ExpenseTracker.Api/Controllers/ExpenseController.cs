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
    public class ExpenseController : ControllerBase
    {
        private readonly IExpenseService _expenseService;

        public ExpenseController(IExpenseService expenseService)
        {
            _expenseService = expenseService;
        }

        private int GetUserId()
        {
            return int.Parse(User.FindFirst(ClaimTypes.NameIdentifier).Value);
        }

        [HttpPost]
        public async Task<IActionResult> AddExpense([FromBody] CreateExpenseDto dto)
        {
            try
            {
                var expense = await _expenseService.AddExpenseAsync(GetUserId(), dto);
                return CreatedAtAction(nameof(AddExpense), expense);
            }
            catch (Exception ex)
            {
                return BadRequest(new { message = ex.Message });
            }
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateExpense(int id, [FromBody] UpdateExpenseDto dto)
        {
            try
            {
                var expense = await _expenseService.UpdateExpenseAsync(GetUserId(), id, dto);
                return Ok(expense);
            }
            catch (Exception ex)
            {
                return BadRequest(new { message = ex.Message });
            }
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteExpense(int id)
        {
            var deleted = await _expenseService.DeleteExpenseAsync(GetUserId(), id);
            if (!deleted)
                return NotFound(new { message = "Harcama bulunamadı." });
            return NoContent();
        }

        [HttpGet("{year}/{month}")]
        public async Task<IActionResult> GetExpenses(int year, int month)
        {
            var expenses = await _expenseService.GetUserExpensesAsync(GetUserId(), year, month);
            return Ok(expenses);
        }

        [HttpGet("total/{year}/{month}")]
        public async Task<IActionResult> GetMonthlyTotal(int year, int month)
        {
            var total = await _expenseService.GetMonthlyTotalAsync(GetUserId(), year, month);
            return Ok(new { total });
        }

        [HttpGet("breakdown/{year}/{month}")]
        public async Task<IActionResult> GetCategoryBreakdown(int year, int month)
        {
            var breakdown = await _expenseService.GetCategoryBreakdownAsync(GetUserId(), year, month);
            return Ok(breakdown);
        }
    }
}