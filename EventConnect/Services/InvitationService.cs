using EventConnect.Entities;
using EventConnect.Models;
using Microsoft.EntityFrameworkCore;
using EventConnect.Projections;
using EventConnect.Exceptions;
using System.Text;

namespace EventConnect.Projections
{
    public static class InvitationProjection
    {
        public static InvitationDto MapToInvitationDto(EventParticipant ep)
        {
            return new InvitationDto
            {
                EventId = ep.EventId,
                UserId = ep.UserId,
                InvitedAt = ep.InvitedAt,
                JoinedAt = ep.JoinedAt,
                Status = ep.Status
            };
        }
    }
}

namespace EventConnect.Services
{
    public interface IInvitationService
    {
        public Task<List<InvitationDto>?> GetInvitations();
        public Task<List<InvitationDto>?> GetInvitations(ParticipationStatus status);
        public Task<InvitationDto?> GetInvitation(string token);
        public Task<string> CreateInvitation(CreateInvitationDto dto);
        public Task<bool> ChangeParticipationStatus(ParticipationStatus status, string token);
    }

    public class InvitationService : IInvitationService
    {
        private const int TOKEN_SIZE = 30;

        private readonly AppDbContext _dbContext;
        private readonly IUserContextService _userContextService;

        public InvitationService(AppDbContext dbContext, IUserContextService userContextService)
        {
            _dbContext = dbContext;
            _userContextService = userContextService;
        }

        public async Task<List<InvitationDto>?> GetInvitations()
        {
            var uid = _userContextService.GetUserId;
            var userInvitations = await _dbContext.EventParticipant
                .Where(ep => ep.UserId == uid)
                .ToListAsync();

            return userInvitations.Select(InvitationProjection.MapToInvitationDto).ToList();
        }

        public async Task<List<InvitationDto>?> GetInvitations(ParticipationStatus status)
        {
            var uid = _userContextService.GetUserId;
            var userInvitations = await _dbContext.EventParticipant
                .Where(ep => ep.UserId == uid)
                .Where(i => i.Status == status)
                .ToListAsync();

            return userInvitations.Select(InvitationProjection.MapToInvitationDto).ToList();
        }

        public async Task<InvitationDto?> GetInvitation(string token)
        {
            var invitation = await _dbContext.EventParticipant
                .FirstAsync(ep => ep.Token == token);

            return InvitationProjection.MapToInvitationDto(invitation);
        }

        public async Task<string> CreateInvitation(CreateInvitationDto dto)
        {
            // AUTHORIZATION AND VALIDATION /////////////////

            // Invitee check
            var uid = _userContextService.GetUserId;

            bool isParticipating = await _dbContext.EventParticipant.AnyAsync(p => 
                p.EventId == dto.EventId && 
                p.UserId == uid && 
                p.Status == ParticipationStatus.Confirmed);
            bool isOrganizing = await _dbContext.Events.AnyAsync(e => 
                e.OrganizerId == uid && 
                e.Id == dto.EventId);
            
            if (!isParticipating && !isOrganizing)
            {
                throw new UnauthorizedAccessException("You are not a participant nor an organizer of the event!");
            }

            // Recipient check
            bool isRecipientParticipating = await _dbContext.EventParticipant.AnyAsync(p =>
                p.EventId == dto.EventId &&
                p.UserId == dto.UserId && 
                p.Status == ParticipationStatus.Confirmed);
            bool isRecipientOrganizing = await _dbContext.Events.AnyAsync(e => 
                e.OrganizerId == dto.UserId && 
                e.Id == dto.EventId);

            if (isRecipientParticipating || isRecipientOrganizing)
            {
                throw new BadRequestException("Recipient is already a participant or an organizer of the event!");
            }

            // CREATION /////////////////////////////////////

            var existingInvitation = await _dbContext.EventParticipant.FirstOrDefaultAsync(ep => ep.UserId == dto.UserId && ep.EventId == dto.EventId);
            var newToken = GenerateRandomInviteToken(TOKEN_SIZE);

            // Resend invitation if it exists in db
            if (existingInvitation != null)
            {
                existingInvitation.InvitedAt = DateTime.Now;
                existingInvitation.JoinedAt = null;
                existingInvitation.Status = ParticipationStatus.Pending;
                existingInvitation.Token = newToken;

                _dbContext.Entry(existingInvitation).State = EntityState.Modified;
                await _dbContext.SaveChangesAsync();
            }
            
            // Create and save changes in db
            else
            {
                var newInvitation = new EventParticipant
                {
                    UserId = dto.UserId,
                    EventId = dto.EventId,
                    InvitedAt = DateTime.Now,
                    JoinedAt = null,
                    Status = ParticipationStatus.Pending,
                    Token = newToken
                };

                _dbContext.EventParticipant.Add(newInvitation);
                await _dbContext.SaveChangesAsync();
            }

            return GenerateInviteUrl(newToken);
        }

        public async Task<bool> ChangeParticipationStatus(ParticipationStatus status, string token)
        {
            // AUTHORIZATION AND VALIDATION /////////////////

            var uid = _userContextService.GetUserId;
            
            // Check whether invitation exists
            var existingInvitation = await _dbContext.EventParticipant.FirstOrDefaultAsync(ep => ep.Token == token);
            if (existingInvitation == null)
            {
                return false;
            }

            // Check whether user is the recipient
            bool isRecipient = existingInvitation.UserId == uid;
            if (!isRecipient)
            {
                return false;
            }

            // UPDATE ///////////////////////////////////////

            existingInvitation.Status = status;
            existingInvitation.JoinedAt = DateTime.Now;
            existingInvitation.Token = null;

            _dbContext.Entry(existingInvitation).State = EntityState.Modified;
            await _dbContext.SaveChangesAsync();

            return true;
        }

        public string GenerateRandomInviteToken(int n)
        {
            Random _random = new Random();
            StringBuilder _token = new StringBuilder();

            const string chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

            for (int i = 0; i < n; i++)
            {
                int index = _random.Next(chars.Length);
                _token.Append(chars[index]);
            }

            return _token.ToString();
        }

        public string GenerateInviteUrl(string token)
        {
            return "https://localhost:5283/invitation/" + token + "/accept";
        }
    }
}
