namespace EventConnect.Entities
{
    public class Message
    {
        public int Id { get; set; }
        public string Name { get; set; }
        public string Email { get; set; }
        public string Text { get; set; }
        public DateTime CreatedAt { get; set; }
        public string Response { get; set; } // Nowe pole na odpowiedź
    }
}
