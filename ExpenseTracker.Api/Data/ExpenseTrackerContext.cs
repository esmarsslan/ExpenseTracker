using ExpenseTracker.Api.Models;
using Microsoft.EntityFrameworkCore;

namespace ExpenseTracker.Api.Data
{
    public class ExpenseTrackerContext : DbContext
    {
        public ExpenseTrackerContext(DbContextOptions<ExpenseTrackerContext> options) : base(options) { }

        public DbSet<User> Users { get; set; }
        public DbSet<Income> Incomes { get; set; }
        public DbSet<Expense> Expenses { get; set; }
        public DbSet<ExpenseCategory> ExpenseCategories { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            // User - Income ilişkisi
            modelBuilder.Entity<Income>()
                .HasOne(i => i.User)
                .WithMany(u => u.Incomes)
                .HasForeignKey(i => i.UserId)
                .OnDelete(DeleteBehavior.Cascade);

            // User - Expense ilişkisi
            modelBuilder.Entity<Expense>()
                .HasOne(e => e.User)
                .WithMany(u => u.Expenses)
                .HasForeignKey(e => e.UserId)
                .OnDelete(DeleteBehavior.Cascade);

            // Expense - Category ilişkisi
            modelBuilder.Entity<Expense>()
                .HasOne(e => e.Category)
                .WithMany(c => c.Expenses)
                .HasForeignKey(e => e.CategoryId)
                .OnDelete(DeleteBehavior.Restrict);

            // Varsayılan kategoriler ekle
            modelBuilder.Entity<ExpenseCategory>().HasData(
                new ExpenseCategory { Id = 1, Name = "Yemek", Description = "Yemek ve içecek harcamaları" },
                new ExpenseCategory { Id = 2, Name = "Ulaşım", Description = "Toplu taşıma, taksi, yakıt" },
                new ExpenseCategory { Id = 3, Name = "Kira", Description = "Ev kirası" },
                new ExpenseCategory { Id = 4, Name = "Faturalar", Description = "Elektrik, su, internet" },
                new ExpenseCategory { Id = 5, Name = "Eğlence", Description = "Sinema, oyun, hobiler" },
                new ExpenseCategory { Id = 6, Name = "Diğer", Description = "Diğer harcamalar" }
            );
        }
    }
}