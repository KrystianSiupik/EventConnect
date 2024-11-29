using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using System.Text.Json;
using Microsoft.IdentityModel.Tokens;
using EventConnect.Services;
using FluentValidation;

namespace EventConnect.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class EventsController : ControllerBase
    {
        private readonly IEventService _eventService;

        public EventsController(IEventService eventService)
        {
            _eventService = eventService;
        }

        [HttpGet]
        public async Task<ActionResult<List<EventDto>>> GetEvents()
        {
            var eventsDto = await _eventService.GetEvents();

            if (eventsDto.IsNullOrEmpty())
            {
                return NotFound();
            }

            return Ok(eventsDto);
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<EventDto>> GetEvent([FromRoute] int id)
        {
            var eventDto = await _eventService.GetEvent(id);
            
            if (eventDto == null)
            {
                return NotFound();
            }

            return Ok(eventDto);
        }

        [Route ("create")]
        [HttpPost]


        public async Task<ActionResult<Event>> CreateEvent([FromBody] CreateEventDto newEventDto)
        {
            // Bind and validation checks are done automatically, don't add it here
            // To change or check validation, see CreateEventDtoValidator.cs in Models/Validators

            try
            {
                var newEvent = await _eventService.CreateEvent(newEventDto);
                return CreatedAtAction(nameof(GetEvent), new { id = newEvent.Id }, newEventDto);
            }
            catch (Exception ex)
            {
                Console.WriteLine($"Błąd podczas tworzenia wydarzenia: {ex.Message}");
                Console.WriteLine($"Szczegóły wyjątku: {ex.InnerException?.Message}");

                return StatusCode(500, $"Błąd podczas tworzenia wydarzenia: {ex.InnerException?.Message}");
            }
        }

        [HttpPut("update/{id}")]
        public async Task<IActionResult> UpdateEvent([FromRoute] int id, [FromBody] UpdateEventDto updatedEvent)
        {
            var EventFound = await _eventService.UpdateEvent(id, updatedEvent);

            if (EventFound == false)
            {
                return NotFound(); // Not updated
            }

            return NoContent(); // Updated
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteEvent([FromRoute] int id)
        {
            var EventFound = await _eventService.DeleteEvent(id);
            
            if (EventFound == false)
            {
                return NotFound(); // Not deleted
            }

            return NoContent(); // Deleted
        }
    }
}
