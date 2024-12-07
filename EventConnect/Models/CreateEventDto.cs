using EventConnect.Entities;

public class CreateEventDto
{
    public string Name { get; set; }
    public string? Description { get; set; }
    public uint MaxAttendance { get; set; }
    public float PriceOfEntry { get; set; }
    public DateTime? StartDate { get; set; }
    public DateTime? EndDate { get; set; }
    public List<int>? Categories {  get; set; }
    public float Latitude { get; set; }
    public float Longitude { get; set; }
}