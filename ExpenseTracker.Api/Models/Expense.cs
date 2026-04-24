namespace ExpenseTracker.Api.Models
{
    public class Expense
    {
        public int Id { get; set; }
        public int UserId { get; set; }
        public int CategoryId { get; set; }
        public decimal Amount { get; set; }
        public DateTime Date { get; set; } = DateTime.UtcNow;
        public string Description { get; set; } // "Kahve", "Benzin" vb.

        public User User { get; set; }
        public ExpenseCategory Category { get; set; }
    }
}