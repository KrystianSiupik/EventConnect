using EventConnect.Entities;

public class Event
{
    public int Id { get; set; }
    public string Name { get; set; }
    public string? Description { get; set; }
    public int OrganizerId { get; set; }

   
    public int? GroupId { get; set; }
    public EventStatus Status { get; set; } = EventStatus.Pending;


 
    public uint MaxAttendance {  get; set; }

    public DateTime? StartDate {  get; set; } = DateTime.Today; 
    public DateTime? EndDate { get; set; } = DateTime.Today;
    public float Latitude { get; set; }
    public float Longitude { get; set; }
    public virtual User Organizer { get; set; }

    public virtual Group? Group { get; set; }
	public virtual ICollection<EventParticipant> Participants { get; set; } = new List<EventParticipant>();
	public virtual ICollection<Hobby> Categories { get; set; } = new List<Hobby>();
}

public enum EventStatus
{
    Pending,
    InProgress,
    Finished


    

}