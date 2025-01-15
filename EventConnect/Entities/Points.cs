using EventConnect.DTOs;

namespace EventConnect.Entities
{
    public class Points
    {
        public UserDto User { get; }
        public double Points_from_attended_events { get; }
        public int Points_From_created_events { get; }
        public double Sum => Points_from_attended_events + Points_From_created_events;

        public Points (UserDto _User, double _pFromAttended, int _pFromCreated)
        {
            User = _User;
            Points_from_attended_events = _pFromAttended;
            Points_From_created_events = _pFromCreated;
        }
    }
}
