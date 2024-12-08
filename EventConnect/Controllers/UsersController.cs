using EventConnect.DTOs;
using EventConnect.Services;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using System.Threading.Tasks;
using System.Security.Claims;
using System.Text.Json;
using System.Text.Json.Serialization;

namespace EventConnect.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class UsersController : ControllerBase
    {
        private readonly IUserService _userService;

        public UsersController(IUserService userService)
        {
            _userService = userService;
        }

        // Obsługa cyklicznych odniesień przy serializacji JSON
        private JsonSerializerOptions JsonSerializerOptions => new JsonSerializerOptions
        {
            ReferenceHandler = ReferenceHandler.Preserve,
            WriteIndented = true // Umożliwia ładne formatowanie JSON (opcjonalne)
        };

        [HttpGet("{userId}")]
        public async Task<IActionResult> GetUserDetailsById(int userId)
        {
            var user = await _userService.GetUserByIdAsync(userId);
            if (user == null)
            {
                return NotFound();
            }

            // Mapowanie użytkownika do UserDetailsDto
            var userDetailsDto = new UserDetailsDto
            {
                Id = user.Id,
                Email = user.Email,
                FirstName = user.FirstName,
                LastName = user.LastName,
                Description = user.Description ?? "Brak opisu",
                IsFirstLogin = user.IsFirstLogin,
                IsEmailConfirmed = user.IsEmailConfirmed,
                
                // Przykładowe mapowanie powiązanych danych
                Hobbies = user.Hobbies.Select(h => new HobbyDto
                {
                    Id = h.Id,
                    Name = h.Name
                }).ToList(),
                
                OrganizedEvents = user.OrganizedEvents.Select(e => new EventDto
                {
                    Id = e.Id,
                    Name = e.Name,
                    StartDate = e.StartDate,
                    EndDate = e.EndDate
                }).ToList(),

                AttendedEvents = user.AttendedEvents.Select(e => new EventDto
                {
                    Id = e.Id,
                    Name = e.Name,
                    StartDate = e.StartDate,
                    EndDate = e.EndDate
                }).ToList(),
                
                // Zmienione na GroupDto
                UserGroups = user.UserGroups.Select(ug => new GroupDto
                {
                    Id = ug.Group.Id,
                    Name = ug.Group.Name,
                    Description = ug.Group.Description
                }).ToList()
            };

            return Ok(userDetailsDto);
        }


        [HttpGet]
        public async Task<IActionResult> GetAllUsers()
        {
            var users = await _userService.GetAllUsersAsync();
            
            // Mapowanie użytkowników na UserDto
            var userDtos = users.Select(u => new UserDto
            {
                Id = u.Id,
                FirstName = u.FirstName,
                LastName = u.LastName,
                Email = u.Email
            }).ToList();

            return Ok(userDtos);
        }


        [HttpPut("update")]
        public async Task<IActionResult> UpdateUser([FromBody] UpdateUserDto updateUserDto)
        {
            // Pobieranie ID użytkownika z Claims w tokenie
            var userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)?.Value);

            // Wywołanie metody UpdateUserAsync z serwisu
            var updatedUser = await _userService.UpdateUserAsync(userId, updateUserDto);

            // Serializacja z ustawieniem cyklicznych odniesień
            var jsonResponse = JsonSerializer.Serialize(updatedUser, JsonSerializerOptions);
            return Content(jsonResponse, "application/json");
        }

        [HttpDelete("delete")]
        public async Task<IActionResult> DeleteUser()
        {
            // Pobieranie ID użytkownika z Claims w tokenie
            var userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)?.Value);

            // Wywołanie metody DeleteUserAsync z serwisu
            var deletedUser = await _userService.DeleteUserAsync(userId);

            // Serializacja z ustawieniem cyklicznych odniesień
            var jsonResponse = JsonSerializer.Serialize(deletedUser, JsonSerializerOptions);
            return Content(jsonResponse, "application/json");
        }
    }
}
