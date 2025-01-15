namespace EventConnect.Models
{
    public class MessageDto
    {
        public int Id { get; set; } // Dodaj Id, aby można było zidentyfikować wiadomość
        public string Name { get; set; }
        public string Email { get; set; }
        public string Text { get; set; }
        public bool isRead { get; set; } = false;
        public string RecaptchaToken { get; set; }
        public string Response { get; set; } // Nowe pole na odpowiedź
    }
}
