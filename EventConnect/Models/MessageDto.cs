namespace EventConnect.Models
{
    public class MessageDto
    {
        public string Name { get; set; }
        public string Email { get; set; }
        public string Text { get; set; }

        public bool isRead { get; set; } = false;
         public string RecaptchaToken { get; set; }
    }
}
