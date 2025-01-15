using EventConnect.DTOs;

namespace EventConnect.Projections
{
    public static class UserProjection
    {
        public static UserDto MapToUserDto(User u)
        {
            return new UserDto
            {
                Id = u.Id,
                FirstName = u.FirstName,
                LastName = u.LastName,
                Email = u.Email
            };
        }
    }
}
