using Microsoft.AspNetCore.Mvc;
using EventConnect.Entities;
using Microsoft.EntityFrameworkCore;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using System.Text.Json; // Dodane

namespace EventConnect.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class EventsController : ControllerBase
    {
        private readonly AppDbContext _dbContext;

        public EventsController(AppDbContext dbContext)
        {
            _dbContext = dbContext;
        }

        [HttpGet]
        public async Task<ActionResult<string>> GetEvents() // Zmieniono typ zwracany na string
        {
            var events = await _dbContext.Events
                .Include(e => e.Organizer)
                .Include(e => e.Localization)
                .Include(e => e.Categories)
                .ToListAsync();

            var options = new JsonSerializerOptions
            {
                ReferenceHandler = System.Text.Json.Serialization.ReferenceHandler.IgnoreCycles,
                MaxDepth = 64, 
                WriteIndented = true
            };
            var jsonResponse = JsonSerializer.Serialize(events, options);

            return Content(jsonResponse, "application/json");
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<string>> GetEvent(int id) // Zmieniono typ zwracany na string
        {
            var eventItem = await _dbContext.Events
                .Include(e => e.Organizer)
                .Include(e => e.Localization)
                .Include(e => e.Categories)
                .FirstOrDefaultAsync(e => e.Id == id);

            if (eventItem == null)
            {
                return NotFound();
            }

            // Ręczna serializacja z ustawieniami
            var options = new JsonSerializerOptions
            {
                // Wyłączenie śledzenia referencji i innych metadanych
                ReferenceHandler = System.Text.Json.Serialization.ReferenceHandler.IgnoreCycles,
                MaxDepth = 64,
                WriteIndented = true
            };
            var jsonResponse = JsonSerializer.Serialize(eventItem, options);

            return Content(jsonResponse, "application/json"); // Zwracamy jako ContentResult
        }
[Route ("CreateEvent")]
[HttpPost]
public async Task<ActionResult<Event>> CreateEvent([FromBody] CreateEventDto newEventDto)
{
    if (newEventDto == null)
    {
        return BadRequest("Brak danych wejściowych.");
    }

    // Walidacja modelu
    if (!ModelState.IsValid)
    {
        // Zbieranie szczegółowych błędów walidacji
        var errors = ModelState
            .Where(m => m.Value.Errors.Count > 0)
            .Select(m => new { Field = m.Key, Errors = m.Value.Errors.Select(e => e.ErrorMessage) })
            .ToArray();
        
        return BadRequest(new { Message = "Błąd walidacji modelu.", Errors = errors });
    }

    // Walidacja danych wejściowych
    if (string.IsNullOrEmpty(newEventDto.Name))
    {
        return BadRequest("Nazwa wydarzenia jest wymagana.");
    }

    if (newEventDto.OrganizerId == 0)
    {
        return BadRequest("Id organizatora jest wymagane.");
    }

    if (newEventDto.LocalizationId == 0)
    {
        return BadRequest("Id lokalizacji jest wymagane.");
    }

    // Tworzenie nowego wydarzenia
    var newEvent = new Event
    {
        Name = newEventDto.Name,
        Description = newEventDto.Description,
        OrganizerId = newEventDto.OrganizerId,
        LocalizationId = newEventDto.LocalizationId,
        MaxAttendance = newEventDto.MaxAttendance,
        PriceOfEntry = newEventDto.PriceOfEntry,
        StartDate = newEventDto.StartDate,
        EndDate = newEventDto.EndDate
    };

    try
    {
        _dbContext.Events.Add(newEvent);
        await _dbContext.SaveChangesAsync();
        return CreatedAtAction(nameof(GetEvent), new { id = newEvent.Id }, newEvent);
    }
    catch (Exception ex)
    {
    // Logowanie szczegółów błędu
    Console.WriteLine($"Błąd podczas tworzenia wydarzenia: {ex.Message}");
    Console.WriteLine($"Szczegóły wyjątku: {ex.InnerException?.Message}");

    // Zwrócenie błędu z dodatkową informacją
    return StatusCode(500, $"Błąd podczas tworzenia wydarzenia: {ex.Message}");
    }
}


[HttpPut("{id}")]
public async Task<IActionResult> UpdateEvent([FromRoute] int id, [FromBody] UpdateEventDto updatedEvent)
{
    var existingEvent = await _dbContext.Events
        .FirstOrDefaultAsync(e => e.Id == id);

    if (existingEvent == null)
    {
        return NotFound();
    }

    // Aktualizowanie tylko tych pól, które zostały przekazane
    if (updatedEvent.Name != null)
        existingEvent.Name = updatedEvent.Name;
    if (updatedEvent.Description != null)
        existingEvent.Description = updatedEvent.Description;
    if (updatedEvent.MaxAttendance.HasValue)
        existingEvent.MaxAttendance = updatedEvent.MaxAttendance.Value;
    if (updatedEvent.PriceOfEntry.HasValue)
        existingEvent.PriceOfEntry = updatedEvent.PriceOfEntry.Value;
    if (updatedEvent.StartDate.HasValue)
        existingEvent.StartDate = updatedEvent.StartDate.Value;
    if (updatedEvent.EndDate.HasValue)
        existingEvent.EndDate = updatedEvent.EndDate.Value;
    if (updatedEvent.LocalizationId.HasValue)
        existingEvent.LocalizationId = updatedEvent.LocalizationId.Value;

    _dbContext.Entry(existingEvent).State = EntityState.Modified;
    await _dbContext.SaveChangesAsync();

    return NoContent();
}


        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteEvent(int id)
        {
            var eventItem = await _dbContext.Events.FindAsync(id);
            if (eventItem == null)
            {
                return NotFound();
            }

            _dbContext.Events.Remove(eventItem);
            await _dbContext.SaveChangesAsync();
            return NoContent();
        }
    }
}
