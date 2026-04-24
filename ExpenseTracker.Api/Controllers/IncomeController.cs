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
    public class IncomeController : ControllerBase
    {
        private readonly IIncomeService _incomeService;

        public IncomeController(IIncomeService incomeService)
        {
            _incomeService = incomeService;
        }

        private int GetUserId()
        {
            return int.Parse(User.FindFirst(ClaimTypes.NameIdentifier).Value);
        }

        [HttpPost]
        public async Task<IActionResult> AddIncome([FromBody] CreateIncomeDto dto)
        {
            try
            {
                var income = await _incomeService.AddIncomeAsync(GetUserId(), dto);
                return CreatedAtAction(nameof(AddIncome), income);
            }
            catch (Exception ex)
            {
                return BadRequest(new { message = ex.Message });
            }
        }

        [HttpGet("{year}/{month}")]
        public async Task<IActionResult> GetIncomes(int year, int month)
        {
            var incomes = await _incomeService.GetUserIncomesAsync(GetUserId(), year, month);
            return Ok(incomes);
        }

        [HttpGet("total/{year}/{month}")]
        public async Task<IActionResult> GetMonthlyTotal(int year, int month)
        {
            var total = await _incomeService.GetMonthlyTotalAsync(GetUserId(), year, month);
            return Ok(new { total });
        }
    }
}