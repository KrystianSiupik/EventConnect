public class Localization
{
    public int Id { get; set; }
    public double Latitude { get; set; }
    public double Longitude { get; set; }

    public virtual ICollection<Event> Events { get; set; } = new List<Event>();
}