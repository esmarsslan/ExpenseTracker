namespace ExpenseTracker.Api.DTOs
{
    public class MonthlySummaryDto
    {
        public decimal TotalIncome { get; set; }
        public decimal TotalExpense { get; set; }
        public decimal Balance => TotalIncome - TotalExpense;
        public Dictionary<string, decimal> CategoryBreakdown { get; set; } = new();
    }
}
