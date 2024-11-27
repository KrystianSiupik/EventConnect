using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace EventConnect
{
    public class AuthenticationSettings
    {
        public string JwtKey {get; set;}
        public int JwtExpireHours {get; set;}
        public string JwtIssuer {get; set;}
        public string GoogleClientId { get; internal set; }
    }
}