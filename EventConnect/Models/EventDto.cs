
using EventConnect.Entities;
using EventConnect.DTOs;


public class EventDto
{
    public int Id { get; set; }
    public string Name { get; set; }
    public string? Description { get; set; }

    public uint MaxAttendance { get; set; }
    public DateTime? StartDate { get; set; }
    public DateTime? EndDate { get; set; }
    public float Latitude { get; set; }
	public float Longitude { get; set; }
public int OrganizerId { get; set; }
    public Event_OrganizerDto Organizer { get; set; }
    public GroupDto? Group { get; set; }
 public virtual ICollection<EventParticipant> Participants { get; set; } = new List<EventParticipant>();

    public virtual ICollection<string>? Categories { get; set; } = new List<string>();
    public bool? IsParticipant { get; set; }
    
    // Zmienione: Dodano Latitude i Longitude
 
}
public class Event_OrganizerDto
{
    public string FirstName { get; set; }
    public string LastName { get; set; }
    public string Email { get; set; }
}