using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using System.Text.Json;
using Microsoft.IdentityModel.Tokens;
using EventConnect.Services;
using EventConnect.Exceptions;
using System.ComponentModel.DataAnnotations;
using System.Security.Claims;
using EventConnect.Controllers.Authorization;
using EventConnect.Entities;
using EventConnect.Models;
using EventConnect.Projections;
using Microsoft.AspNetCore.Authorization;
using EventConnect.DTOs;
using Microsoft.Data.SqlClient;

namespace EventConnect.Projections
{
    public static class EventProjection
    {
        public static EventDto MapToEventDto(Event e)
        {
            return new EventDto
            {
                Id = e.Id,
                Name = e.Name,
                Description = e.Description,
                Organizer = new Event_OrganizerDto
                {
                    FirstName = e.Organizer.FirstName,
                    LastName = e.Organizer.LastName,
                    Email = e.Organizer.Email
                },
                Group = GroupProjection.MapToGroupDto(e.Group),
                MaxAttendance = e.MaxAttendance,
                Latitude = e.Latitude,
                Longitude = e.Longitude,
                StartDate = e.StartDate,
                EndDate = e.EndDate,
                OrganizerId = e.OrganizerId,
                
                Categories = e.Categories.Select(a => a.Name).ToList()
            };
        }   
    }

    public static class GroupProjection
    {
        public static GroupDto? MapToGroupDto(Group? g)
        {
            if (g == null)
            {
                return null;
            }

            return new GroupDto
            {
                Id = g.Id,
                Name = g.Name,
                Description = g.Description
            };
        }
    }
}


namespace EventConnect.Services
{
    public interface IEventService
    {
        public Task<List<EventDto>> GetEvents();
        public Task<List<EventDto>> GetEvents(int month, int year);
        public Task<List<EventDto>> GetEventHistory(int id, string? role = "attendee");
        public Task<EventDto> GetEvent(int id);
        public Task<List<EventDto>> GetFilteredEvents(EventFilterDto filter);
        public Task<EventDto> CreateEvent(CreateEventDto newEventDto);
        public Task<bool> UpdateEvent(int id, UpdateEventDto updatedEvent);
        public Task<bool> DeleteEvent(int id);
        public Task<List<int>> GetMonthlyEventCountsAsync(int year);
        public Task JoinEvent(int eventId);
        public Task LeaveEvent(int eventId);
        public Task<List<EventDto>> GetEventsByUser();
    }

    public class EventService : IEventService
    {
        private readonly AppDbContext _dbContext;
        private readonly IAuthorizationService _authorizationService;
        private readonly IUserContextService _userContextService;
        private readonly IEmailService _emailService;

        public EventService(AppDbContext dbContext, IAuthorizationService authorizationService, IUserContextService userContextService, IEmailService emailService)
        {
	        _dbContext = dbContext;
	        _authorizationService = authorizationService;
	        _userContextService = userContextService;
	        _emailService = emailService;
        }

        public async Task<List<EventDto>> GetEvents()
        {
            var userId = _userContextService.GetUserId;

            var events = await _dbContext.Events
                .Include(e => e.Organizer)
                .Include(e => e.Participants)
                .ThenInclude(ep => ep.User)
                .Include(e => e.Categories)
                .Include(e => e.Group)
                .ThenInclude(g => g.UserGroups)
                .ToListAsync();

            // Authorization
            List<EventDto> eventsDto = new();
            foreach (var eventSingle in events)
            {
                var authorizationResult = await _authorizationService.AuthorizeAsync(
                    _userContextService.User, eventSingle, new ResourceOperationRequirement(ResourceOperation.Read)
                );

                if (authorizationResult.Succeeded)
                {
                    // Check if the user is a participant
                    bool isParticipant = eventSingle.Participants.Any(p => p.UserId == userId);

                    // Map to DTO and include isParticipant flag
                    var eventDto = Projections.EventProjection.MapToEventDto(eventSingle);
                    eventDto.IsParticipant = isParticipant;

                    eventsDto.Add(eventDto);
                }
            }

            return eventsDto;
        }

        public async Task<List<EventDto>> GetEvents(int month, int year)
        {
			var events = await _dbContext.Events
				.Where(e => e.StartDate.HasValue &&
				            e.StartDate.Value.Year == year &&
				            e.StartDate.Value.Month == month)
				.Include(e => e.Organizer)
				.Include(e => e.Participants)
				.ThenInclude(ep => ep.User)
				.Include(e => e.Categories)
                .Include(e => e.Group)
                    .ThenInclude(g => g.UserGroups)
				.ToListAsync();

            // Authorization
            List<EventDto> eventsDto = new();
            foreach (var eventSingle in events)
            {
                var authorizationResult = _authorizationService.AuthorizeAsync(_userContextService.User, eventSingle, new ResourceOperationRequirement(ResourceOperation.Read)).Result;

                if (authorizationResult.Succeeded)
                {
                    eventsDto.Add(Projections.EventProjection.MapToEventDto(eventSingle));
                }
            }

            return eventsDto;
        }

		public async Task<List<EventDto>> GetEventHistory(int id, string? role)
		{
			int isAttendee = string.Compare("attendee", role, StringComparison.OrdinalIgnoreCase);
			int isOrganiser = string.Compare("organizer", role, StringComparison.OrdinalIgnoreCase);

			var eventsDto = new List<EventDto>();

			if (isAttendee == 0)
			{
				eventsDto = await _dbContext.Events
					.Where(e => e.Status == EventStatus.Finished)
					.Include(e => e.Participants)
					.ThenInclude(ep => ep.User)
					.Where(e => e.Participants.Any(ep => ep.UserId == id)) // Sprawdzanie uczestnictwa
					.Include(e => e.Organizer)
					.Include(e => e.Categories)
                    .Include(e => e.Group)
                        .ThenInclude(g => g.UserGroups)
                    .Select(e => EventProjection.MapToEventDto(e))
					.ToListAsync();
			}
			else if (isOrganiser == 0)
			{
				eventsDto = await _dbContext.Events
					.Where(e => e.Status == EventStatus.Finished && e.OrganizerId == id)
					.Include(e => e.Organizer)
					.Include(e => e.Participants)
					.ThenInclude(ep => ep.User)
					.Include(e => e.Categories)
                    .Include(e => e.Group)
                        .ThenInclude(g => g.UserGroups)
                    .Select(e => EventProjection.MapToEventDto(e))
					.ToListAsync();
			}

			return eventsDto;
		}

        public async Task<EventDto> GetEvent(int id)
        {
            var eventSingle = await _dbContext.Events
                    .Where(e => e.Id == id)
                    .Include(e => e.Organizer)
                    .Include(e => e.Participants)
                    .ThenInclude(ep => ep.User)
                    .Include(e => e.Categories)
                    .Include(e => e.Group)
                        .ThenInclude(g => g.UserGroups)
                    .FirstOrDefaultAsync();
            
            // Authorization
            var authorizationResult = _authorizationService.AuthorizeAsync(_userContextService.User, eventSingle, new ResourceOperationRequirement(ResourceOperation.Read)).Result;

            if (!authorizationResult.Succeeded)
            {
                return null;
            }

            return EventProjection.MapToEventDto(eventSingle);
        }

		public async Task<EventDto> CreateEvent(CreateEventDto dto)
        {
            var newEvent = new Event
            {
                Name = dto.Name,
                Description = dto.Description,
                OrganizerId = _userContextService.GetUserId,
                GroupId = dto.GroupId ?? null,
                Longitude = dto.Longitude,
                Latitude = dto.Latitude,
                Status = EventStatus.Pending, 
                MaxAttendance = dto.MaxAttendance,
                StartDate = dto.StartDate ?? DateTime.Today,
                EndDate = dto.EndDate,
                Group = await _dbContext.Groups
                    .Include(g => g.UserGroups)
                    .FirstOrDefaultAsync(g => g.Id == dto.GroupId),
                Categories = await _dbContext.Hobbies
                    .Where(h => dto.Categories.Contains(h.Id))
                    .ToListAsync(),
            };

            var authorizationResult = _authorizationService.AuthorizeAsync(_userContextService.User, newEvent, new ResourceOperationRequirement(ResourceOperation.Create)).Result;

            if (!authorizationResult.Succeeded)
            {
                throw new UnauthorizedAccessException(authorizationResult.Failure.FailureReasons.First().Message);
            }

            _dbContext.Events.Add(newEvent);
            await _dbContext.SaveChangesAsync();

            return await GetEvent(newEvent.Id);
        }

        public async Task<bool> UpdateEvent(int id, UpdateEventDto updatedEvent)
        {
            var existingEvent = await _dbContext.Events
                .FirstOrDefaultAsync(e => e.Id == id);

            if (existingEvent == null)
            {
                return false;
            }

            var authorizationResult = _authorizationService.AuthorizeAsync(_userContextService.User, existingEvent, new ResourceOperationRequirement(ResourceOperation.Update)).Result;

            if (!authorizationResult.Succeeded)
            {
                throw new UnauthorizedAccessException(authorizationResult.Failure.FailureReasons.First().Message);
            }

            // Aktualizowanie tylko tych pól, które zostały przekazane

            if (updatedEvent.Name != null)
                existingEvent.Name = updatedEvent.Name;
            if (updatedEvent.Description != null)
                existingEvent.Description = updatedEvent.Description;
            if (updatedEvent.MaxAttendance.HasValue)
                existingEvent.MaxAttendance = updatedEvent.MaxAttendance.Value;
            if (updatedEvent.StartDate.HasValue)
                existingEvent.StartDate = updatedEvent.StartDate.Value;
            if (updatedEvent.EndDate.HasValue)
                existingEvent.EndDate = updatedEvent.EndDate.Value;


            _dbContext.Entry(existingEvent).State = EntityState.Modified;
            await _dbContext.SaveChangesAsync();

			var participants = await _dbContext.EventParticipant
				.Where(p => p.EventId == id)
				.Include(p => p.User) 
				.ToListAsync();
			
			foreach (var participant in participants)
			{
				var emailBody = $"<p>Cześć {participant.User.FirstName},</p>" + 
				                $"<p>Event <b>{existingEvent.Name}</b> został zmodyfikowany. Sprawdź szczegóły w aplikacji.</p>";

				await _emailService.SendEmailAsync(participant.User.Email, "Event został zmodyfikowany", emailBody);
			}

			return true;
		}

        public async Task<bool> DeleteEvent(int id)
        {
            var eventItem = await _dbContext.Events.FindAsync(id);
            if (eventItem == null)
            {
                return false;
            }

			var authorizationResult = _authorizationService.AuthorizeAsync(_userContextService.User, eventItem, new ResourceOperationRequirement(ResourceOperation.Delete)).Result;

            if (!authorizationResult.Succeeded)
            {
                throw new UnauthorizedAccessException(authorizationResult.Failure.FailureReasons.First().Message);
            }

            var participants = _dbContext.EventParticipant.Where(ep => ep.EventId == id);
                _dbContext.EventParticipant.RemoveRange(participants);
                _dbContext.Events.Remove(eventItem);

            await _dbContext.SaveChangesAsync();
            return true;
        }

        public async Task<List<EventDto>> GetFilteredEvents(EventFilterDto filter)
		{
			var query = _dbContext.Events
				.AsNoTracking()
				.Include(e => e.Participants)
					.ThenInclude(ep => ep.User)
				.Include(e => e.Categories)
				.Include(e => e.Organizer)
				.Include(e => e.Group)
					.ThenInclude(g => g.UserGroups)
				.AsQueryable();
		
		
			if (!string.IsNullOrEmpty(filter.SearchPhrase))
			{
				query = query.Where(e => e.Name.ToLower().Contains(filter.SearchPhrase.ToLower()) ||
				                         (e.Description != null && e.Description.ToLower().Contains(filter.SearchPhrase.ToLower())));
			}
		
			if (filter.Categories != null && filter.Categories.Any())
			{
				query = query.Where(e => e.Categories.Any(c => filter.Categories.Contains(c.Name)));
			}
		
			if (filter.StartDate.HasValue)
			{
				query = query.Where(e => e.StartDate >= filter.StartDate);
			}
		
			if (filter.EndDate.HasValue)
			{
				query = query.Where(e => e.EndDate <= filter.EndDate);
			}
		
			var events = await query.ToListAsync();
		
			
		
			List<EventDto> eventsDto = new();
			foreach (var eventSingle in events)
			{
				if (eventSingle == null)
				{
					continue; 
				}
		
				var authorizationResult = await _authorizationService.AuthorizeAsync(_userContextService.User, eventSingle, new ResourceOperationRequirement(ResourceOperation.Read));
				if (authorizationResult.Succeeded)
				{
					eventsDto.Add(Projections.EventProjection.MapToEventDto(eventSingle));
				}
			}
		
			return eventsDto;
		}

		public async Task<List<int>> GetMonthlyEventCountsAsync(int year)
		{
			// Zainicjalizuj listę wyników z 12 elementami równymi 0
			var eventCounts = Enumerable.Repeat(0, 12).ToList();

			// Grupowanie i zliczanie wydarzeń na podstawie miesiąca rozpoczęcia (StartDate)
			var groupedEvents = await _dbContext.Events
				.Where(e => e.StartDate.HasValue && e.StartDate.Value.Year == year) // Filtrujemy po roku i nie-nullowych StartDate
				.GroupBy(e => e.StartDate.Value.Month)                              // Grupujemy po miesiącu
				.Select(g => new
				{
					Month = g.Key,                  // Miesiąc (1 - 12)
					EventCount = g.Count()          // Liczba wydarzeń w danym miesiącu
				})
				.ToListAsync();

			// Ustaw liczby wydarzeń dla odpowiednich miesięcy
			foreach (var item in groupedEvents)
			{
				eventCounts[item.Month - 1] = item.EventCount;
			}

			return eventCounts;
		}

		public async Task JoinEvent(int eventId)
		{
			var userId = _userContextService.GetUserId;
			
            // 1. Whether event exists
            var eventEntity = await _dbContext.Events.FindAsync(eventId);
			if (eventEntity == null)
            {
				throw new NotFoundException("Event not found!");
            }

            // 2. Whether user belongs to a group, if event is closed
            if (eventEntity.GroupId != null)
            {
                var belongsToGroup = _dbContext.Groups.Any(g => g.Id == eventEntity.GroupId && g.UserGroups.Any(ug => ug.UserId == userId));
                if (belongsToGroup == false)
                {
                    throw new UnauthorizedAccessException("User does not belong to group!");
                }
            }

            // 3. Whether user is already a participant or organizer
            bool isParticipant = await _dbContext.EventParticipant.AnyAsync(ep => ep.EventId == eventId && ep.UserId == userId && ep.Status == ParticipationStatus.Confirmed);
            bool isOrganizer = await _dbContext.Events.AnyAsync(e => e.Id == eventId && e.OrganizerId == userId);
            
            if (isParticipant || isOrganizer)
            {
				throw new BadRequestException("You have already joined this event!");
            }

            var participant = new EventParticipant
            {
                EventId = eventId,
                UserId = userId,
                InvitedAt = null,
                JoinedAt = DateTime.Now,
                Status = ParticipationStatus.Confirmed,
			};

			_dbContext.EventParticipant.Add(participant);
			await _dbContext.SaveChangesAsync();
		}

        public async Task LeaveEvent(int eventId)
        {
            var userId = _userContextService.GetUserId;

            var participant = await _dbContext.EventParticipant.FirstOrDefaultAsync(ep => ep.EventId == eventId && ep.UserId == userId);
            if (participant == null)
                throw new NotFoundException("You are not a participant of this event");

            _dbContext.EventParticipant.Remove(participant);
            await _dbContext.SaveChangesAsync();
        }

        public async Task<List<EventDto>> GetEventsByUser()
        {
            var uid = _userContextService.GetUserId;

            // Pobierz wydarzenia, w których uczestniczy użytkownik
            var userEvents = await _dbContext.EventParticipant
                .Where(ep => ep.UserId == uid) 
                .Include(ep => ep.Event) 
                .Select(ep => ep.Event) 
                .ToListAsync();

            // Mapuj wydarzenia na DTO
            return userEvents.Select(EventProjection.MapToEventDto).ToList();
        }
	}
}
