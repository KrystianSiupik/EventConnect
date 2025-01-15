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
                OrganizerId = e.OrganizerId,
                Participants = e.Participants.Select(p => p.UserId).ToList(),
                Categories = e.Categories.Select(a => a.Name).ToList()
            };
        }
    }
}