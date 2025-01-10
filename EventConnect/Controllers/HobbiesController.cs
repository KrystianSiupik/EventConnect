using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using EventConnect.Entities;
using EventConnect.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace EventConnect.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class HobbiesController : ControllerBase
    {
        private readonly AppDbContext _dbContext;

        public HobbiesController(AppDbContext dbContext)
        {
            _dbContext = dbContext;
        }

        [Authorize]
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Hobby>>> GetHobbies()
        {
            var hobbies = await _dbContext.Hobbies.ToListAsync();
            return Ok(hobbies);
        }
    }
}
