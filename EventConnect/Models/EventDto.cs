using EventConnect.Entities;

public class EventDto
{

    public int Id { get; set; }
    public string Name { get; set; }
    public string? Description { get; set; }
    public int OrganizerId { get; set; }
    public int LocalizationId { get; set; }
    public uint MaxAttendance { get; set; }
    public float PriceOfEntry { get; set; }
    public DateTime? StartDate { get; set; }
    public DateTime? EndDate { get; set; }

    public Event_OrganizerDto Organizer { get; set; }
    public string Localization { get; set; }
    public virtual ICollection<int>? Attendees { get; set; } = new List<int>();
    public virtual ICollection<string>? Categories { get; set; } = new List<string>();

}

public class Event_OrganizerDto
{
    public string FirstName { get; set; }
    public string LastName { get; set; }
    public string Email { get; set; }
}