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
        modelBuilder.Entity<User>()
            .HasMany(u => u.Hobbies)
            .WithMany(h => h.Users)
            .UsingEntity(j => j.ToTable("UserHobbies"));

        modelBuilder.Entity<User>()
            .Property(u => u.IsFirstLogin)
            .HasDefaultValue(true);


        modelBuilder.Entity<Event>()
            .HasMany(u => u.Categories)
            .WithMany(h => h.Events)
            .UsingEntity(j => j.ToTable("EventCategories"));

        modelBuilder.Entity<Event>()
            .HasOne(u => u.Organizer)
            .WithMany(h => h.Events)
            .HasForeignKey(e => e.OrganizerId);

        modelBuilder.Entity<Event>()
            .Property(u => u.PriceOfEntry)
            .HasDefaultValue(0.00F);
    }
}