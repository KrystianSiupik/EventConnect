public class UpdateEventDto
{
    public string? Name { get; set; }
    public string? Description { get; set; }
    public uint? MaxAttendance { get; set; }
    public DateTime? StartDate { get; set; }
    public DateTime? EndDate { get; set; }

    public float? Latitude { get; set; }
	public float? Longitude { get; set; }

}