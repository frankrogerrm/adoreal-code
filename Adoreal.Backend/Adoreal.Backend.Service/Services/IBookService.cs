using Adoreal.Backend.Service.Entities;

namespace Adoreal.Backend.Service.Services
{
    public interface IBookService
    {
        Task<List<Book>> GetAllAsync();
        Task<Book> GetByIdAsync(int id);
        Task<Book> CreateAsync(string author, string title, int year);
        Task DeleteAsync(int id);
    }
}
