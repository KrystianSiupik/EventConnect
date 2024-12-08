using EventConnect.Entities;
using EventConnect.DTOs;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Newtonsoft.Json;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace EventConnect.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class GroupsController : ControllerBase
    {
        private readonly AppDbContext _context;

        public GroupsController(AppDbContext context)
        {
            _context = context;
        }

        // GET: api/Groups
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Group>>> GetGroups()
        {
            var groups = await _context.Groups
                .Include(g => g.UserGroups)
                    .ThenInclude(ug => ug.User)
                .ToListAsync();

            // Transform the groups to include simplified User objects
            var simplifiedGroups = groups.Select(group => new
            {
                group.Id,
                group.Name,
                group.Description,
            }).ToList();

            var jsonString = JsonConvert.SerializeObject(simplifiedGroups, Formatting.Indented,
                new JsonSerializerSettings
                {
                    ReferenceLoopHandling = ReferenceLoopHandling.Ignore
                });

            return Content(jsonString, "application/json");
        }

        // GET: api/Groups/5
        [HttpGet("{id}")]
        public async Task<ActionResult<Group>> GetGroup(int id)
        {
            var group = await _context.Groups
                .Include(g => g.UserGroups)
                    .ThenInclude(ug => ug.User)
                .FirstOrDefaultAsync(g => g.Id == id);

            if (group == null)
            {
                return NotFound();
            }

            var simplifiedGroup = new
            {
                group.Id,
                group.Name,
                group.Description,
                UserGroups = group.UserGroups.Select(ug => new
                {
                    User = new
                    {
                        ug.User.Id,
                        ug.User.FirstName,
                        ug.User.LastName,
                    },
                }).ToList()
            };

            var jsonString = JsonConvert.SerializeObject(simplifiedGroup, Formatting.Indented,
                new JsonSerializerSettings
                {
                    ReferenceLoopHandling = ReferenceLoopHandling.Ignore
                });

            return Content(jsonString, "application/json");
        }

        // POST: api/Groups
        [HttpPost]
        public async Task<ActionResult<Group>> CreateGroup(Group group)
        {
            _context.Groups.Add(group);
            await _context.SaveChangesAsync();

            return CreatedAtAction(nameof(GetGroup), new { id = group.Id }, group);
        }

        // PUT: api/Groups/5
        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateGroup(int id, Group group)
        {
            if (id != group.Id)
            {
                return BadRequest();
            }

            _context.Entry(group).State = EntityState.Modified;
            await _context.SaveChangesAsync();

            return NoContent();
        }

        // DELETE: api/Groups/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteGroup(int id)
        {
            var group = await _context.Groups.FindAsync(id);
            if (group == null)
            {
                return NotFound();
            }

            _context.Groups.Remove(group);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        // POST: api/Groups/AddUserToGroup
        [HttpPost("AddUserToGroup")]
        public async Task<IActionResult> AddUserToGroup([FromBody] AddUserToGroupDto addUserToGroupDto)
        {
            var group = await _context.Groups.FindAsync(addUserToGroupDto.GroupId);
            var user = await _context.Users.FindAsync(addUserToGroupDto.UserId);

            if (group == null || user == null)
            {
                return NotFound();
            }

            var userGroup = new UserGroup
            {
                UserId = addUserToGroupDto.UserId,
                GroupId = addUserToGroupDto.GroupId
            };

            _context.UserGroups.Add(userGroup);
            await _context.SaveChangesAsync();

            return Ok();
        }

        // POST: api/Groups/RemoveUserFromGroup
        [HttpPost("RemoveUserFromGroup")]
        public async Task<IActionResult> RemoveUserFromGroup([FromBody] AddUserToGroupDto removeUserFromGroupDto)
        {
            var userGroup = await _context.UserGroups
                .FirstOrDefaultAsync(ug => ug.UserId == removeUserFromGroupDto.UserId && ug.GroupId == removeUserFromGroupDto.GroupId);

            if (userGroup == null)
            {
                return NotFound();
            }

            _context.UserGroups.Remove(userGroup);
            await _context.SaveChangesAsync();

            return Ok();
        }
    }
}
