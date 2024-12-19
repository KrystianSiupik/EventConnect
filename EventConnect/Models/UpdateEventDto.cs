public class UpdateEventDto
{
    public string? Name { get; set; }
    public string? Description { get; set; }
    public uint? MaxAttendance { get; set; }
    public DateTime? StartDate { get; set; }
    public DateTime? EndDate { get; set; }
    
    // Zmienione: Dodano Latitude i Longitude, usunięto PriceOfEntry i LocalizationId
    public decimal Latitude { get; set; }
    public decimal  Longitude { get; set; }
}
