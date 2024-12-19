using EventConnect.Entities;
using Microsoft.EntityFrameworkCore;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
    {
        
    }

    public DbSet<User> Users { get; set; }
    public DbSet<Role> Roles { get; set; }
    public DbSet<Address> Addresses { get; set; }
    public DbSet<Hobby> Hobbies { get; set; }
    public DbSet<Event> Events { get; set; }
    public DbSet<Attendee> Attendees { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        // USER

        modelBuilder.Entity<User>()
            .HasMany(u => u.Hobbies)
            .WithMany(h => h.Users)
            .UsingEntity("UserHobbies");

        modelBuilder.Entity<User>()
            .Property(u => u.IsFirstLogin)
            .HasDefaultValue(true);

        // EVENT

        modelBuilder.Entity<Event>()
            .HasOne(u => u.Organizer)
            .WithMany(h => h.OrganizedEvents)
            .HasForeignKey(e => e.OrganizerId)
            .OnDelete(DeleteBehavior.Cascade);  // Specify delete behavior to avoid orphaned events.

        modelBuilder.Entity<Event>()
            .HasMany(u => u.Attendees)
            .WithMany(h => h.AttendedEvents)
            .UsingEntity<Attendee>( 
                l => l.HasOne<User>().WithMany().HasForeignKey(e => e.UserId).OnDelete(DeleteBehavior.NoAction),
                r => r.HasOne<Event>().WithMany().HasForeignKey(e => e.EventId).OnDelete(DeleteBehavior.NoAction));

        modelBuilder.Entity<Event>()
            .HasMany(u => u.Categories)
            .WithMany(h => h.Events)
            .UsingEntity("EventCategories");

      
     

        // Add Longitude and Latitude with decimal type
        modelBuilder.Entity<Event>()
            .Property(e => e.Longitude)
            .HasColumnType("decimal(18, 6)")  // Zmieniono z double na decimal z precyzją 18 cyfr ogólnych i 6 po przecinku
            .HasDefaultValue(null);

        modelBuilder.Entity<Event>()
            .Property(e => e.Latitude)
            .HasColumnType("decimal(18, 6)")  // Zmieniono z double na decimal z precyzją 18 cyfr ogólnych i 6 po przecinku
            .HasDefaultValue(null);

        // ATTENDEE

        modelBuilder.Entity<Attendee>()
            .Property(u => u.CreationDate)
            .HasDefaultValueSql("getdate()");  // Default to current date when an Attendee is created.

        // Add other necessary configurations as needed
    }
}
