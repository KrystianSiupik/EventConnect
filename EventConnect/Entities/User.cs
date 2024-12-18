using EventConnect.Entities;

public class User
{
	public int Id { get; set; }
	public string Email { get; set; }
	public string FirstName { get; set; }
	public string LastName { get; set; }
	public DateTime? DateOfBirth { get; set; }
	public string PasswordHash { get; set; }
	public int RoleId { get; set; }
    public int? AddressId { get; set; }
    public string? Description { get; set; }
    public bool IsFirstLogin { get; set; } = true;
    public virtual Address Address { get; set; }
    public virtual Role Role { get; set; }
    public virtual ICollection<Hobby> Hobbies { get; set; } = new List<Hobby>();
    public virtual ICollection<Event> OrganizedEvents { get; set; } = new List<Event>();
	public virtual ICollection<EventParticipant> Events { get; set; } = new List<EventParticipant>();
	public ICollection<UserGroup> UserGroups { get; set; }
	public bool IsEmailConfirmed { get; set; } = false;
}