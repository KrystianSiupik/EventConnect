using EventConnect.Entities;

public class Event
{
    public int Id { get; set; }
    public string Name { get; set; }
    public string? Description { get; set; }
    public int OrganizerId { get; set; }
    public int LocalisationId { get; set; }
    public uint MaxAttendance {  get; set; }
    public float PriceOfEntry { get; set; } = 0.0F;
    public DateTime StartDate {  get; set; }
    public DateTime? EndDate { get; set; }

    public virtual User Organizer { get; set; }
    public virtual Localization Localization { get; set; }
    public virtual ICollection<Hobby> Categories { get; set; } = new List<Hobby>();
}