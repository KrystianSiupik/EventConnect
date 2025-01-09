using EventConnect.Entities;

namespace EventConnect.Models
{
    public class InvitationDto
    {
        public int EventId { get; set; }
        public int UserId { get; set; }
        public DateTime? InvitedAt { get; set; }
        public DateTime? JoinedAt { get; set; } = DateTime.Now;
        public ParticipationStatus Status { get; set; } = ParticipationStatus.Pending;
    }

    public class CreateInvitationDto
    {
        public int EventId { get; set; }
        public int UserId { get; set; }
    }

    public class UpdateInvitationDto
    {
        public string Token { get; set; }
    }
}
