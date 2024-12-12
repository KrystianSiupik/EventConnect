using EventConnect.Entities;
using EventConnect.Models;
using Google;
using Microsoft.AspNetCore.Mvc;
using System;
using System.Linq;
using System.Threading.Tasks;

[ApiController]
[Route("api/[controller]")]
public class MessageController : ControllerBase
{
    private readonly AppDbContext _context;

    public MessageController(AppDbContext context)
    {
        _context = context;
    }

    [HttpPost]
    public async Task<IActionResult> SendMessage([FromBody] MessageDto messageDto)
    {
        var today = DateTime.UtcNow.Date;
        var userMessagesToday = _context.Messages
            .Where(m => m.Email == messageDto.Email && m.CreatedAt.Date == today)
            .Count();

        if (userMessagesToday >= 3)
        {
            return BadRequest("You have reached the limit of 3 messages per day.");
        }

        var message = new Message
        {
            Name = messageDto.Name,
            Email = messageDto.Email,
            Text = messageDto.Text,
            CreatedAt = DateTime.UtcNow
        };

        _context.Messages.Add(message);
        await _context.SaveChangesAsync();

        return Ok("Message sent successfully.");
    }
}