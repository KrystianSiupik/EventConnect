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

    public DbSet<EventParticipant> EventParticipant { get; set; }
    public DbSet<RefreshToken> RefreshTokens { get; set; }
    public DbSet<Message> Messages { get; set; }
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
                .HasMany(e => e.Categories)
                .WithMany(c => c.Events)
                .UsingEntity<Dictionary<string, object>>("EventCategories",
                    l => l.HasOne<Hobby>().WithMany().HasForeignKey("HobbyId").OnDelete(DeleteBehavior.Restrict),
                    r => r.HasOne<Event>().WithMany().HasForeignKey("EventId").OnDelete(DeleteBehavior.Cascade));

            entity
                .Property(e => e.Status)
                .HasComputedColumnSql("CASE " +
                                      "WHEN EndDate < GETDATE() THEN 2 " +
                                      "WHEN StartDate <= GETDATE() THEN 1 " +
                                      "ELSE 0 " +
                                      "END");
        });


        modelBuilder.Entity<UserGroup>()
            .HasKey(ug => new { ug.UserId, ug.GroupId });

        modelBuilder.Entity<UserGroup>()
            .HasOne(ug => ug.User)
            .WithMany(u => u.UserGroups)
            .HasForeignKey(ug => ug.UserId);
      
     

        // Add Longitude and Latitude with decimal type
        modelBuilder.Entity<Event>()
            .Property(e => e.Longitude)
            .HasColumnType("decimal(18, 6)")  // Zmieniono z double na decimal z precyzją 18 cyfr ogólnych i 6 po przecinku
            .HasDefaultValue(null);

        modelBuilder.Entity<Event>()
            .Property(e => e.Latitude)
            .HasColumnType("decimal(18, 6)")  // Zmieniono z double na decimal z precyzją 18 cyfr ogólnych i 6 po przecinku
            .HasDefaultValue(null);

        modelBuilder.Entity<UserGroup>()
            .HasOne(ug => ug.Group)
            .WithMany(g => g.UserGroups)
            .HasForeignKey(ug => ug.GroupId);
    

        modelBuilder.Entity<EventParticipant>()
	        .HasKey(ep => new { ep.EventId, ep.UserId }); // Klucz złożony

        modelBuilder.Entity<EventParticipant>()
	        .HasOne(ep => ep.Event) // Relacja z Event
	        .WithMany(e => e.Participants)
	        .HasForeignKey(ep => ep.EventId);

        modelBuilder.Entity<EventParticipant>()
	        .HasOne(ep => ep.User) // Relacja z User
	        .WithMany(u => u.Events)
	        .HasForeignKey(ep => ep.UserId);
	}
}
