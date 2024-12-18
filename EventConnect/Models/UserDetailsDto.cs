using EventConnect.Entities;
namespace EventConnect.DTOs;
public class UserDetailsDto
{
    public int Id { get; set; }
    public string Email { get; set; }
    public string FirstName { get; set; }
    public string LastName { get; set; }
    public DateTime DateOfBirth { get; set; }
    public string Description { get; set; }
    public bool IsFirstLogin { get; set; }
    public bool IsEmailConfirmed { get; set; }

    // Zagnieżdżone obiekty
    public List<HobbyDto> Hobbies { get; set; } = new List<HobbyDto>();
    public List<EventDto> OrganizedEvents { get; set; } = new List<EventDto>();
    public List<EventDto> AttendedEvents { get; set; } = new List<EventDto>();
    public List<GroupDto> UserGroups { get; set; } = new List<GroupDto>();
}