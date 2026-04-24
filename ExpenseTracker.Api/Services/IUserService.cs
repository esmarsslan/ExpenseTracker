using ExpenseTracker.Api.Models;

namespace ExpenseTracker.Api.Services
{
    public interface IUserService
    {
        Task<User> RegisterAsync(string username, string email, string password);
        Task<User> LoginAsync(string email, string password);
        Task<User> GetUserByIdAsync(int id);
        Task<bool> UserExistsAsync(string email);
    }
}