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
    public DbSet<Localization> Localizations { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        // Apply a default delete behavior for foreign keys
        foreach (var entityType in modelBuilder.Model.GetEntityTypes())
        {
            foreach (var foreignKey in entityType.GetForeignKeys())
            {
                foreignKey.DeleteBehavior = DeleteBehavior.Restrict;
            }
        }

        // USER (USERHOBBIES)
        modelBuilder.Entity<User>(entity =>
        {

            entity
                .HasMany(u => u.Hobbies)
                .WithMany(h => h.Users)
                .UsingEntity<Dictionary<string, object>>("UserHobbies",
                    l => l.HasOne<Hobby>().WithMany().HasForeignKey("HobbyId").OnDelete(DeleteBehavior.Cascade),
                    r => r.HasOne<User>().WithMany().HasForeignKey("UserId").OnDelete(DeleteBehavior.Cascade));

            entity
                .Property(u => u.IsFirstLogin)
                .HasDefaultValue(true);

        });

        // EVENT (ATTENDEES, EVENTCATEGORIES)
        modelBuilder.Entity<Event>(entity =>
        {
            entity
                .HasOne(u => u.Organizer)
                .WithMany(h => h.OrganizedEvents)
                .HasForeignKey(e => e.OrganizerId);

            entity
                .HasMany(u => u.Attendees)
                .WithMany(h => h.AttendedEvents)
                .UsingEntity<Dictionary<string, object>>("Attendees",
                    l => l.HasOne<User>().WithMany().HasForeignKey("AttendeeId").OnDelete(DeleteBehavior.NoAction),
                    r => r.HasOne<Event>().WithMany().HasForeignKey("EventId").OnDelete(DeleteBehavior.Cascade));

            entity
                .HasMany(u => u.Categories)
                .WithMany(h => h.Events)
                .UsingEntity<Dictionary<string, object>>("EventCategories",
                    l => l.HasOne<Hobby>().WithMany().HasForeignKey("HobbyId").OnDelete(DeleteBehavior.Restrict),
                    r => r.HasOne<Event>().WithMany().HasForeignKey("EventId").OnDelete(DeleteBehavior.Cascade));

            entity
                .Property(u => u.PriceOfEntry)
                .HasDefaultValue(0.00F);
        });
    }
}