using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using System.Text.Json;
using Microsoft.IdentityModel.Tokens;
using EventConnect.Services;
using System.Security.Claims;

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

        // .../api/events
        // .../api/events?month={MM}&year={YYYY}
        [HttpGet] 
        public async Task<ActionResult<List<EventDto>>> GetEvents([FromQuery] int? month, [FromQuery] int? year)
        {
            List<EventDto> EventsDto;

            if (month.HasValue && year.HasValue)
                { EventsDto = await _eventService.GetEvents(month.Value, year.Value); }
            else
                { EventsDto = await _eventService.GetEvents(); }

            if (EventsDto.IsNullOrEmpty())
            {
                return NotFound();
            }

            return Ok(EventsDto);
        }

        // .../api/events/history
        // .../api/events/history?uid={user_id}&role={'attendee' / 'organizer'}
        //
        // By default role will be set to 'attendee'
        [HttpGet("history")]
        public async Task<ActionResult<List<EventDto>>> GetEventHistory([FromQuery] int uid, [FromQuery] string? role)
        {
            var EventsDto = await _eventService.GetEventHistory(uid, role ?? "attendee");

            if (EventsDto.IsNullOrEmpty())
            {
                return NotFound();
            }

            return Ok(EventsDto);
        }

        // .../api/events/count
        // .../api/events/count?month={MM}&year={YYYY}
        [HttpGet("count")]
        public async Task<ActionResult<int>> GetEventsCount([FromQuery] int? month, [FromQuery] int? year)
        {
            List<EventDto> EventsDto;

            if (month.HasValue && year.HasValue)
                { EventsDto = await _eventService.GetEvents(month.Value, year.Value); }
            else
                { EventsDto = await _eventService.GetEvents(); }

            if (EventsDto.IsNullOrEmpty())
            {
                return NotFound();
            }

            return Ok(EventsDto.Count);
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
        public async Task<ActionResult<EventDto>> CreateEvent([FromBody] CreateEventDto dto)
        {
            // Bind and validation checks are done automatically, don't add it here
            // To change or check validation, see CreateEventDtoValidator.cs in Models/Validators

            try
            {
                var newEventDto = await _eventService.CreateEvent(dto);
                return CreatedAtAction(nameof(GetEvent), new { id = newEventDto.Id }, newEventDto);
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
