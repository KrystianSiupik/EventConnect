using System.Net;
using System.Net.Mail;
using System.Threading.Tasks;
using Microsoft.Extensions.Configuration;

namespace EventConnect.Services
{
    public interface IEmailService
    {
        Task SendEmailAsync(string to, string subject, string body);
        Task SendPasswordResetEmailAsync(string to, string token);
    }
    public class EmailService : IEmailService
    {
        private readonly SmtpClient _smtpClient;
        private readonly string _fromEmail;

        public EmailService(IConfiguration configuration)
        {
            _smtpClient = new SmtpClient(configuration["EmailSettings:SmtpServer"])
            {
                Port = int.Parse(configuration["EmailSettings:Port"]),
                Credentials = new NetworkCredential(configuration["EmailSettings:Username"], configuration["EmailSettings:Password"]),
                EnableSsl = true,
            };
            _fromEmail = configuration["EmailSettings:FromEmail"];
        }

        public async Task SendEmailAsync(string to, string subject, string body)
        {
            var mailMessage = new MailMessage
            {
                From = new MailAddress(_fromEmail),
                Subject = subject,
                Body = body,
                IsBodyHtml = true,
            };
            mailMessage.To.Add(to);

            await _smtpClient.SendMailAsync(mailMessage);
        }
        public async Task SendPasswordResetEmailAsync(string to, string token)
        {
            var resetLink = $"https://localhost:7127/reset-password?token={token}&email={to}";
            var subject = "Reset your password";
            var body = $"Please reset your password by clicking this link: <a href=\"{resetLink}\">Reset Password</a>";

            await SendEmailAsync(to, subject, body);
        }
    }
}

