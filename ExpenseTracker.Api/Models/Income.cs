namespace ExpenseTracker.Api.Models
{
    public class Income
    {
        public int Id { get; set; }
        public int UserId { get; set; }
        public decimal Amount { get; set; }
        public DateTime Date { get; set; } = DateTime.UtcNow;
        public string Description { get; set; } // "Aylık Maaş", "Bonus" vb.

        public User User { get; set; }
    }
}