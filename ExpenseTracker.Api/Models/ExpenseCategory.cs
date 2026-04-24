using Microsoft.EntityFrameworkCore;
namespace ExpenseTracker.Api.Models
{
    public class ExpenseCategory
    {
        public int Id { get; set; }
        public string Name { get; set; } // "Yemek", "Ulaşım", "Kira" vb.
        public string Description { get; set; }

        public ICollection<Expense> Expenses { get; set; } = new List<Expense>();
    }
}