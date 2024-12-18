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
using Microsoft.AspNetCore.Authorization;
using EventConnect.DTOs;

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
                Attendees = e.Attendees.Select(a => a.Id).ToList(),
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
    }

    public class EventService : IEventService
    {
        private readonly AppDbContext _dbContext;
        private readonly IAuthorizationService _authorizationService;
        private readonly IUserContextService _userContextService;

        public EventService(AppDbContext dbContext, IAuthorizationService authorizationService, IUserContextService userContextService)
        {
	        _dbContext = dbContext;
	        _authorizationService = authorizationService;
	        _userContextService = userContextService;
        }

        public async Task<List<EventDto>> GetEvents()
        {
            var events = await _dbContext.Events
                .Include(e => e.Organizer)
                .Include(e => e.Attendees)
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


        public async Task<List<EventDto>> GetEvents(int month, int year)
        {
			var events = await _dbContext.Events
				.Where(e => e.StartDate.HasValue &&
				            e.StartDate.Value.Year == year &&
				            e.StartDate.Value.Month == month)
				.Include(e => e.Organizer)
				.Include(e => e.Attendees)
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
					.Include(e => e.Attendees)
					.Where(e => e.Attendees.Any(a => a.Id == id))
					.Include(e => e.Organizer)
					.Include(e => e.Categories)
                    .Include(e => e.Group)
                        .ThenInclude(g => g.UserGroups)
                    .Select(e => Projections.EventProjection.MapToEventDto(e))
					.ToListAsync();
			}
			else if (isOrganiser == 0)
			{
				eventsDto = await _dbContext.Events
					.Where(e => e.Status == EventStatus.Finished && e.OrganizerId == id)
					.Include(e => e.Organizer)
					.Include(e => e.Attendees)
					.Include(e => e.Categories)
                    .Include(e => e.Group)
                        .ThenInclude(g => g.UserGroups)
                    .Select(e => Projections.EventProjection.MapToEventDto(e))
					.ToListAsync();
			}

			return eventsDto;
		}

        public async Task<EventDto> GetEvent(int id)
        {
            var eventSingle = await _dbContext.Events
                    .Where(e => e.Id == id)
                    .Include(e => e.Organizer)
                    .Include(e => e.Attendees)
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

            var eventDto = Projections.EventProjection.MapToEventDto(eventSingle);
            return eventDto;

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
                MaxAttendance = dto.MaxAttendance,
                StartDate = dto.StartDate ?? DateTime.Today,
                EndDate = dto.EndDate,
                Group = await _dbContext.Groups
                    .Include(g => g.UserGroups)
                    .FirstOrDefaultAsync(g => g.Id == dto.GroupId),
                Categories = await _dbContext.Hobbies
                    .Where(h => dto.Categories.Contains(h.Id))
                    .ToListAsync()
            };

            var authorizationResult = _authorizationService.AuthorizeAsync(_userContextService.User, newEvent, new ResourceOperationRequirement(ResourceOperation.Create)).Result;

            if (!authorizationResult.Succeeded)
            {
                throw new UnauthorizedAccessException(authorizationResult.Failure.FailureReasons.First().Message);
            }

            _dbContext.Events.Add(newEvent);
            await _dbContext.SaveChangesAsync();

            var newEventDto = await GetEvent(newEvent.Id);

            return newEventDto;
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

            _dbContext.Events.Remove(eventItem);
            await _dbContext.SaveChangesAsync();
            return true;
        }

        public async Task<List<EventDto>> GetFilteredEvents(EventFilterDto filter)
        {
            var query = _dbContext.Events
                .Include(e => e.Attendees)
                .Include(e => e.Categories)
                .AsQueryable();
   
            if (!string.IsNullOrEmpty(filter.SearchPhrase))
            {
                query = query.Where(e => e.Name.ToLower().Contains(filter.SearchPhrase.ToLower()) ||
                                        e.Description.ToLower().Contains(filter.SearchPhrase.ToLower()));
            }
            
            if (filter.Categories != null && filter.Categories.Any())
            {
                query = query.Where(e => e.Categories.Any(c => filter.Categories.Contains(c.Name)));
            }
            
            if (filter.StartDate.HasValue)
            {
                query = query.Where(e => e.StartDate >= filter.StartDate.Value);
            }
            if (filter.EndDate.HasValue)
            {
                query = query.Where(e => e.EndDate <= filter.EndDate.Value);
            }

            // Authorization
            List<EventDto> eventsDto = new();
            foreach (var eventSingle in query)
            {
                var authorizationResult = _authorizationService.AuthorizeAsync(_userContextService.User, eventSingle, new ResourceOperationRequirement(ResourceOperation.Read)).Result;

                if (authorizationResult.Succeeded)
                {
                    eventsDto.Add(Projections.EventProjection.MapToEventDto(eventSingle));
                }
            }

            return eventsDto;

/*            return await query
                .Select(e => new EventDto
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
                    MaxAttendance = e.MaxAttendance,
                    Latitude = e.Latitude,
                    Longitude = e.Longitude,
                    StartDate = e.StartDate,
                    EndDate = e.EndDate,
                    Attendees = e.Attendees.Select(a => a.Id).ToList(),
                    Categories = e.Categories.Select(a => a.Name).ToList()
                })
                .ToListAsync();*/
        }

    }
}
