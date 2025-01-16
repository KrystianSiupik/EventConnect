using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace EventConnect.Models
{
    public class EventFilterDto
    {
        public string? SearchPhrase { get; set; }
        public List<string>? Categories { get; set; }
        public DateTime? StartDate { get; set; }
        public DateTime? EndDate { get; set; }
        public float? RadiusInKm { get; set; }
        public float? UserLatitude { get; set; }
        public float? UserLongitude { get; set; }
	}
}