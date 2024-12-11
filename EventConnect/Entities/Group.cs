public class Group
{
    public int Id { get; set; }
    public string Name { get; set; }  // Nazwa grupy
    public string Description { get; set; } // Opis grupy
    public ICollection<UserGroup> UserGroups { get; set; }
}
