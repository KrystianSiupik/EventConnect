using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Collections.Generic;
using System.Linq;
using System.Security.Claims;
using System.Threading.Tasks;
using System.Text.Json;
using EventConnect.Models;
using Microsoft.IdentityModel.Tokens;
using EventConnect.Services;
using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;

namespace EventConnect.Controllers
{
	[Authorize]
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
		[Authorize]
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
		// .../api/events/history?uid={uid}&role={'attendee' / 'organizer'}
		[Authorize]
		[HttpGet("history")]
		public async Task<ActionResult<List<EventDto>>> GetEventHistory([FromQuery] int? uid, [FromQuery] string? role)
		{
			uid ??= int.Parse(User.FindFirst(ClaimTypes.NameIdentifier).Value);
			role ??= "attendee";

			var EventsDto = await _eventService.GetEventHistory(uid.Value, role);

			if (EventsDto.IsNullOrEmpty())
			{
				return NotFound();
			}

			return Ok(EventsDto);
		}

		// .../api/events/count
		// .../api/events/count?month={MM}&year={YYYY}
		[Authorize]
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

		// .../api/events/{id}
		[Authorize]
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

		// .../api/events/create
		[Authorize]
		[HttpPost("create")]
		public async Task<ActionResult<EventDto>> CreateEvent([FromBody] CreateEventDto dto)
		{
			var newEventDto = await _eventService.CreateEvent(dto);

			return CreatedAtAction(nameof(GetEvent), new { id = newEventDto.Id }, newEventDto);
		}

		// .../api/events/update/{id}
		[Authorize]
		[HttpPut("update/{id}")]
		public async Task<IActionResult> UpdateEvent([FromRoute] int id, [FromBody] UpdateEventDto updatedEvent)
		{
			var EventUpdated = await _eventService.UpdateEvent(id, updatedEvent);

			if (EventUpdated == false)
			{
				return NotFound(); // Not updated
			}

			return NoContent(); // Updated
		}

		// .../api/events/{id}
		[Authorize]
		[HttpDelete("{id}")]
		public async Task<IActionResult> DeleteEvent([FromRoute] int id)
		{
			var EventDeleted = await _eventService.DeleteEvent(id);
			
			if (EventDeleted == false)
			{
				return NotFound(); // Not deleted
			}

			return NoContent(); // Deleted
		}

        [HttpGet("filteredEvents")]
        public async Task<IActionResult> GetEvents([FromQuery] EventFilterDto filter)
        {
            var events = await _eventService.GetFilteredEvents(filter);
            return Ok(events);
        }

        [Authorize]
		[HttpGet("countByMonth")]
		public async Task<ActionResult<List<int>>> GetEventsCountByMonth([FromQuery] int year)
		{
			if (year == 0)
			{
				return BadRequest("Year is required.");
			}

			// Pobierz liczbę wydarzeń dla każdego miesiąca w danym roku
			var eventCounts = await _eventService.GetMonthlyEventCountsAsync(year);

			if (eventCounts == null || eventCounts.Count == 0)
			{
				return NotFound("No events found for the specified year.");
			}

			return Ok(eventCounts);
		}

        // .../api/events/userEvents
        // .../api/events/userEvents?uid={uid}&role={'attendee' / 'organizer'}
        [Authorize]
        [HttpGet("userEvents")]
		public async Task<IActionResult> GetUserEvents([FromQuery] string? role)
		{
			var userEvents = await _eventService.GetEventsByUser(role);

            if (userEvents.IsNullOrEmpty())
            {
                return NotFound();
            }

            return Ok(userEvents);
		}

        // .../api/events/userEvents/count
        // .../api/events/userEvents/count?uid={uid}&role={'attendee' / 'organizer'}
        [Authorize]
        [HttpGet("userEvents/count")]
        public async Task<IActionResult> GetUserEventsCount([FromQuery] string? role)
        {
            var userEvents = await _eventService.GetEventsByUser(role);

            return Ok(userEvents.Count);
        }

        // .../api/events/leave/{id}
        [Authorize]
        [HttpPost("leave/{id}")]
		public async Task<IActionResult> LeaveEvent([FromRoute] int id)
		{
			await _eventService.LeaveEvent(id);

			return Ok("Successfully left the event.");
		}

        // .../api/events/join/{id}
        [Authorize]
        [HttpPost("join/{id}")]
		public async Task<IActionResult> JoinEvent([FromRoute] int id)
		{
			await _eventService.JoinEvent(id);

			return Ok("Successfully joined the event.");
		}

		// .../api/events/my-points
		[Authorize]
		[HttpGet("my-points")]
		public async Task<IActionResult> GetEventPoints()
		{
            var (pointsFromAttended, pointsFromCreated) = await _eventService.GetEventPoints();

			// Anonymous class (for labels)
			var points = new { 
				Sum = pointsFromAttended + pointsFromCreated, 
				Points_from_attended_events = pointsFromAttended, 
				Points_From_created_events = pointsFromCreated 
			};

            return Ok(points);
		}

		/*[HttpGet("userEvents")]
		public async Task<IActionResult> GetUserEvents()
		{
			var userEvents = await _eventService.GetEventsByUser();

			return Ok(userEvents);
		}*/

	}
}