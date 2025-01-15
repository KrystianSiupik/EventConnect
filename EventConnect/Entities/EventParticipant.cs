namespace EventConnect.Entities
{
	public class EventParticipant
	{
		public int EventId { get; set; }
		public int UserId { get; set; }
		public DateTime? InvitedAt { get; set; } = DateTime.Now;
        public DateTime? JoinedAt { get; set; } = DateTime.Now;
		public ParticipationStatus Status { get; set; } = ParticipationStatus.Pending;
		public string? Token { get; set; }
		
		public virtual Event Event { get; set; }
		public virtual User User { get; set; }
	}

	public enum ParticipationStatus
	{
		Pending,
		Confirmed,
		Declined
	}

}
