using Adoreal.Backend.Api.Models;
using Adoreal.Backend.Service.Services;
using Microsoft.AspNetCore.Mvc;

namespace Adoreal.Backend.Api.Controllers
{
    [ApiController]
    [Route("[controller]")]
    public class BookController : ControllerBase
    {
        private readonly IBookService _bookService;
        public BookController(IBookService bookService) { 
            _bookService = bookService;
        }

        [HttpGet]
        [Route("Get")]
        public async Task<IActionResult> GetBooksAsync()
        {
            var result = await _bookService.GetAllAsync();
            return Ok(result);
        }

        [HttpGet]
        [Route("GetById/{id}")]
        public async Task<IActionResult> GetBooksAsync(int id)
        {
            var result = await _bookService.GetByIdAsync(id);
            return Ok(result);
        }

        [HttpPost]
        [Route("Create")]
        public async Task<IActionResult> CreateAsync(BookModel model)
        {
            var result = await _bookService.CreateAsync(model.Author, model.Title, model.Year);
            return Ok(result);
        }

        [HttpDelete]
        [Route("Delete/{id}")]
        public async Task<IActionResult> DeleteAsync(int id)
        {
            await _bookService.DeleteAsync(id);
            return Ok();
        }
    }
}
