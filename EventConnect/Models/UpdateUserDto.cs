using EventConnect.Entities;
namespace EventConnect.DTOs
{
    public class UpdateUserDto
    {
        public string FirstName { get; set; }
        public string LastName { get; set; }
        public string Email { get; set; }
        public AddressDto? Address { get; set; }

        public DateTime? DateOfBirth { get; set; }
    }
}
