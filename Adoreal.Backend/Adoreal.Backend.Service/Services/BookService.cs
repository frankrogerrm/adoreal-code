using Adoreal.Backend.Service.Entities;

namespace Adoreal.Backend.Service.Services
{
    public class BookService : IBookService
    {
        private List<Book> books = new List<Book>();
        public BookService()
        {
            books = new List<Book>()
            {
                new Book()
                {
                    Author= "Author 1",
                    Id=1,
                    Title="Title 1",
                    Year=1910
                },
                new Book()
                {
                    Author= "Author 2",
                    Id=2,
                    Title="Title 2",
                    Year=1920
                },
                new Book()
                {
                    Author= "Author 3",
                    Id=3,
                    Title="Title 3",
                    Year=1930
                },
                new Book()
                {
                    Author= "Author 4",
                    Id=4,
                    Title="Title 4",
                    Year=1940
                },
                new Book()
                {
                    Author= "Author 5",
                    Id=5,
                    Title="Title 5",
                    Year=1950
                }
            };
        }

        public async Task<List<Book>> GetAllAsync()
        {
            return books.OrderBy(x=>x.Id).ToList();
        }

        public async Task<Book> GetByIdAsync(int id)
        {
            return books.FirstOrDefault(x => x.Id==id)!;
        }

        public async Task<Book> CreateAsync(string author, string title, int year)
        {
            var model = new Book()
            {
                Author = author,
                Title = title,
                Year = year,
                Id=books.Max(x => x.Id)+1
            };
            books.Add(model);
            return model;
        }

        public async Task DeleteAsync(int id)
        {
            books.Remove(books.FirstOrDefault(x => x.Id==id)!);
        }
    }
}
