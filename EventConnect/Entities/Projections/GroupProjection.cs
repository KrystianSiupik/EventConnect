using EventConnect.DTOs;

namespace EventConnect.Projections
{
    public static class GroupProjection
    {
        public static GroupDto? MapToGroupDto(Group? g)
        {
            if (g == null)
            {
                return null;
            }

            return new GroupDto
            {
                Id = g.Id,
                Name = g.Name,
                Description = g.Description
            };
        }
    }
}
