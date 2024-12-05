using System.ComponentModel.DataAnnotations;

namespace EventConnect.Models
{
    public class RequestPasswordResetDto
    {
        [Required]
        [EmailAddress]
        public string Email { get; set; }
    }
}
