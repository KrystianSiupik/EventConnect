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

    // Nowe DbSet'y dla grup
    public DbSet<Group> Groups { get; set; }
    public DbSet<UserGroup> UserGroups { get; set; }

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

        // Istniejące konfiguracje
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
                .HasOne(e => e.Organizer)
                .WithMany(o => o.OrganizedEvents)
                .HasForeignKey(e => e.OrganizerId);

            entity
                .HasMany(e => e.Attendees)
                .WithMany(a => a.AttendedEvents)
                .UsingEntity<Dictionary<string, object>>("Attendees",
                    l => l.HasOne<User>().WithMany().HasForeignKey("AttendeeId").OnDelete(DeleteBehavior.NoAction),
                    r => r.HasOne<Event>().WithMany().HasForeignKey("EventId").OnDelete(DeleteBehavior.Cascade));

            entity
                .HasMany(e => e.Categories)
                .WithMany(c => c.Events)
                .UsingEntity<Dictionary<string, object>>("EventCategories",
                    l => l.HasOne<Hobby>().WithMany().HasForeignKey("HobbyId").OnDelete(DeleteBehavior.Restrict),
                    r => r.HasOne<Event>().WithMany().HasForeignKey("EventId").OnDelete(DeleteBehavior.Cascade));

            entity
                .Property(e => e.PriceOfEntry)
                .HasDefaultValue(0.00F);

            entity
                .Property(e => e.Status)
                .HasDefaultValue(EventStatus.Pending);
        });

        // Definicja klucza złożonego w tabeli UserGroup
        modelBuilder.Entity<UserGroup>()
            .HasKey(ug => new { ug.UserId, ug.GroupId });

        modelBuilder.Entity<UserGroup>()
            .HasOne(ug => ug.User)
            .WithMany(u => u.UserGroups)
            .HasForeignKey(ug => ug.UserId);

        modelBuilder.Entity<UserGroup>()
            .HasOne(ug => ug.Group)
            .WithMany(g => g.UserGroups)
            .HasForeignKey(ug => ug.GroupId);
    }
}