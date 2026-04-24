namespace ExpenseTracker.Api.DTOs
{
    public class CreateIncomeDto
    {
        public decimal Amount { get; set; }
        public DateTime Date { get; set; }
        public string Description { get; set; }
    }
}