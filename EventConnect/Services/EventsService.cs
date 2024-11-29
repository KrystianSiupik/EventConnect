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

namespace EventConnect.Services
{
    public interface IEventService
    {
        public Task<List<EventDto>> GetEvents();
        public Task<EventDto> GetEvent(int id);
        public Task<Event> CreateEvent(CreateEventDto newEventDto);
        public Task<bool> UpdateEvent(int id, UpdateEventDto updatedEvent);
        public Task<bool> DeleteEvent(int id);
    }

    public class EventService : IEventService
    {
        private readonly AppDbContext _dbContext;

        public EventService(AppDbContext dbContext)
        {
            _dbContext = dbContext;
        }

        public async Task<List<EventDto>> GetEvents()
        {
            var eventsDto = await _dbContext.Events
                .Include(e => e.Attendees)
                .Include(e => e.Localization)
                .Include(e => e.Categories)
                .Select(e => new EventDto
                {
                    Id = e.Id,
                    Name = e.Name,
                    Description = e.Description,
                    OrganizerId = e.OrganizerId,
                    Organizer = new Event_OrganizerDto
                    {
                        FirstName = e.Organizer.FirstName,
                        LastName = e.Organizer.LastName,
                        Email = e.Organizer.Email
                    },
                    LocalizationId = e.LocalizationId,
                    Localization = e.Localization.Coordinates,
                    MaxAttendance = e.MaxAttendance,
                    PriceOfEntry = e.PriceOfEntry,
                    StartDate = e.StartDate,
                    EndDate = e.EndDate,
                    Attendees = e.Attendees.Select(a => a.Id).ToList(),
                    Categories = e.Categories.Select(a => a.Name).ToList()
                })
                .ToListAsync();

            return eventsDto;
        }

        public async Task<EventDto> GetEvent(int id)
        {
            var eventDto = await _dbContext.Events
                .Where(e => e.Id == id)
                .Include(e => e.Organizer)
                .Include(e => e.Attendees)
                .Include(e => e.Localization)
                .Include(e => e.Categories)
                .Select(e => new EventDto
                {
                    Id = e.Id,
                    Name = e.Name,
                    Description = e.Description,
                    OrganizerId = e.OrganizerId,
                    Organizer = new Event_OrganizerDto
                    {
                        FirstName = e.Organizer.FirstName,
                        LastName = e.Organizer.LastName,
                        Email = e.Organizer.Email
                    },
                    LocalizationId = e.LocalizationId,
                    Localization = e.Localization.Coordinates,
                    MaxAttendance = e.MaxAttendance,
                    PriceOfEntry = e.PriceOfEntry,
                    StartDate = e.StartDate,
                    EndDate = e.EndDate,
                    Attendees = e.Attendees.Select(a => a.Id).ToList(),
                    Categories = e.Categories.Select(a => a.Name).ToList()
                })
                .FirstOrDefaultAsync();

            return eventDto;
        }

        public async Task<Event> CreateEvent(CreateEventDto newEventDto)
        {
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

            _dbContext.Events.Add(newEvent);
            await _dbContext.SaveChangesAsync();   
                
            return newEvent;
        }

        // TODO: Add validation to UpdateEvent!
        public async Task<bool> UpdateEvent(int id, UpdateEventDto updatedEvent)
        {
            var existingEvent = await _dbContext.Events
                .FirstOrDefaultAsync(e => e.Id == id);

            if (existingEvent == null)
            {
                return false;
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

            return true;
        }

        public async Task<bool> DeleteEvent(int id)
        {
            var eventItem = await _dbContext.Events.FindAsync(id);
            if (eventItem == null)
            {
                return false;
            }

            _dbContext.Events.Remove(eventItem);
            await _dbContext.SaveChangesAsync();
            return true;
        }
    }
}
