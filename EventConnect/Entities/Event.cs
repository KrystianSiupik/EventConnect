using EventConnect.Entities;

public class Event
{
    public int Id { get; set; }
    public string Name { get; set; }
    public string? Description { get; set; }
    public int OrganizerId { get; set; }

 public decimal Latitude { get; set; }
    public decimal Longitude { get; set; }    public uint MaxAttendance {  get; set; }
  
    public DateTime? StartDate {  get; set; } = DateTime.Today; 
    public DateTime? EndDate { get; set; } = DateTime.Today;

    public virtual User Organizer { get; set; }
    public virtual ICollection<User> Attendees { get; set; } = new List<User>();

    public virtual ICollection<Hobby> Categories { get; set; } = new List<Hobby>();
}