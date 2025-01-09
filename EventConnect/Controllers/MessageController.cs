using EventConnect.Entities;
using EventConnect.Models;
using EventConnect.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System;
using System.Linq;
using System.Threading.Tasks;

[ApiController]
[Route("api/[controller]")]
public class MessageController : ControllerBase
{
    private readonly AppDbContext _context;
    private readonly RecaptchaService _recaptchaService;
    private readonly IEmailService _emailService;

    public MessageController(AppDbContext context, RecaptchaService recaptchaService, IEmailService emailService)
    {
        _context = context;
        _recaptchaService = recaptchaService;
        _emailService = emailService;
    }

    // Endpoint do wysyłania wiadomości
    [HttpPost]
    public async Task<IActionResult> SendMessage([FromBody] MessageDto messageDto)
    {
        // Weryfikacja reCAPTCHA
        var isValidRecaptcha = await _recaptchaService.VerifyCaptchaAsync(messageDto.RecaptchaToken);
        if (!isValidRecaptcha)
        {
            return BadRequest("Invalid captcha.");
        }

        // Limit wiadomości na dzień
        var today = DateTime.UtcNow.Date;
        var userMessagesToday = _context.Messages
            .Where(m => m.Email == messageDto.Email && m.CreatedAt.Date == today)
            .Count();

        if (userMessagesToday >= 3)
        {
            return BadRequest("You have reached the limit of 3 messages per day.");
        }

        // Tworzenie nowej wiadomości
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

    // Endpoint do pobierania wiadomości (dostępny tylko dla administratorów)
    [HttpGet]
    [Authorize(Roles = "admin")]
    public IActionResult GetMessages([FromQuery] int page = 1, [FromQuery] int pageSize = 10)
    {
        // Paginacja wiadomości
        var messages = _context.Messages
            .OrderByDescending(m => m.CreatedAt)
            .Skip((page - 1) * pageSize)
            .Take(pageSize)
            .Select(m => new
            {
                m.Id,
                m.Name,
                m.Email,
                m.Text,
                CreatedAt = m.CreatedAt.ToString("yyyy-MM-dd HH:mm:ss") // Formatowanie daty
            })
            .ToList();

        return Ok(messages);
    }


 [HttpDelete]
    [Authorize(Roles = "admin")]
    public async Task<IActionResult> DeleteMessages([FromBody] int[] ids)
    {
        if (ids == null || ids.Length == 0)
        {
            return BadRequest("No message IDs provided.");
        }

        // Pobierz wiadomości z bazy danych
        var messagesToDelete = _context.Messages.Where(m => ids.Contains(m.Id)).ToList();

        if (!messagesToDelete.Any())
        {
            return NotFound("No messages found for the provided IDs.");
        }

        // Usuń wiadomości
        _context.Messages.RemoveRange(messagesToDelete);
        await _context.SaveChangesAsync();

        return Ok("Messages deleted successfully.");
    }
    // Endpoint do wysyłania odpowiedzi na wiadomości
    [HttpPost("respond")]
    [Authorize(Roles = "admin")]
    public async Task<IActionResult> RespondToMessage([FromBody] MessageDto messageDto)
    {
        if (messageDto == null || messageDto.Id == 0 || string.IsNullOrEmpty(messageDto.Response))
        {
            return BadRequest("Invalid message data.");
        }

        var message = await _context.Messages.FindAsync(messageDto.Id);
        if (message == null)
        {
            return NotFound("Message not found.");
        }

        message.Response = messageDto.Response;
        await _context.SaveChangesAsync();

        // Wysyłanie odpowiedzi e-mailem
        var subject = "Odpowiedź na pytanie do administracji EventConnect";
        var body = $"<p>{messageDto.Response}</p>";
        await _emailService.SendEmailAsync(message.Email, subject, body);

        return Ok("Response sent successfully.");
    }
}