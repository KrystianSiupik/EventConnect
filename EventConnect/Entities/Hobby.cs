namespace EventConnect.Entities
{
    public class Hobby
    {
        public int Id { get; set; }
        public string Name { get; set; }

        public virtual ICollection<User> Users { get; set; } = new List<User>();
        public virtual ICollection<Event> Events { get; set; } = new List<Event>();
    }
}
