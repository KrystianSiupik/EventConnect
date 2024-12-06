using EventConnect.DTOs;
using EventConnect.Services;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using System.Threading.Tasks;
using System.Security.Claims;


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

    [HttpGet("{userId}")]
    public async Task<IActionResult> GetUserById(int userId)
    {
        var user = await _userService.GetUserByIdAsync(userId);
        if (user == null)
        {
            return NotFound();
        }
        return Ok(user);
    }

    [HttpGet]
    public async Task<IActionResult> GetAllUsers()
    {
        var users = await _userService.GetAllUsersAsync();
        return Ok(users);
    }

[HttpPut("update")]
public async Task<IActionResult> UpdateUser([FromBody] UpdateUserDto updateUserDto)
{
    // Pobieranie ID użytkownika z Claims w tokenie
    var userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)?.Value);
    
    // Wywołanie metody UpdateUserAsync z serwisu
    var updatedUser = await _userService.UpdateUserAsync(userId, updateUserDto);
    
    return Ok(updatedUser);
}


    // Metoda do usunięcia użytkownika (DELETE)
    [HttpDelete("delete")]
public async Task<IActionResult> DeleteUser()
{
    // Pobieranie ID użytkownika z Claims w tokenie
    var userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier)?.Value);

    // Wywołanie metody DeleteUserAsync z serwisu
    var deletedUser = await _userService.DeleteUserAsync(userId);
    
    return Ok(deletedUser);
}

}

}
