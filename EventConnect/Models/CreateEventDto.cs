public class CreateEventDto
{
    public string Name { get; set; }
    public string? Description { get; set; }
    public int OrganizerId { get; set; }
    public uint MaxAttendance { get; set; }
    public DateTime? StartDate { get; set; }
    public DateTime? EndDate { get; set; }
    public List<int>? Categories { get; set; }
    
    // Zmienione: Dodano Latitude i Longitude, usunięto PriceOfEntry i LocalizationId
    public decimal Latitude { get; set; }
    public decimal Longitude { get; set; }
}
