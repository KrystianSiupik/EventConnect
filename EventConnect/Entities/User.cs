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
    public int? AddressId {get; set;}
    public virtual Address Address {get; set;}
	public virtual Role Role { get; set; }
    public string? Description { get; set; }
    public virtual ICollection<Hobby> Hobbies { get; set; } = new List<Hobby>();
	public bool IsFirstLogin { get; set; } = true;
}