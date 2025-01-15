public class Localization
{
    public int Id { get; set; }
    public string Coordinates { get; set; }

    public virtual ICollection<Event> Events { get; set; } = new List<Event>();
}