using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using EventConnect.Models;
using FluentValidation;

namespace EventConnect.Models.Validators
{
    public class CreateInvitationDtoValidator : AbstractValidator<CreateInvitationDto>
    {
        public CreateInvitationDtoValidator(AppDbContext dbContext)
        {
            RuleFor(x => x.EventId)
                .Custom((value, context) =>
                {
                    var EventExists = dbContext.Events
                        .Any(e => e.Id == value);

                    if (EventExists != true)
                    {
                        context.AddFailure("Events", "Event does not exist.");
                    }
                });
            RuleFor(x => x.UserId)
                .Custom((value, context) =>
                {
                    var UserExists = dbContext.Users
                        .Any(e => e.Id == value);

                    if (UserExists != true)
                    {
                        context.AddFailure("Users", "User does not exist.");
                    }
                });
        }
    }

    public class UpdateInvitationDtoValidator : AbstractValidator<UpdateInvitationDto>
    {
        public UpdateInvitationDtoValidator(AppDbContext dbContext)
        {
            RuleFor(x => x.Token)
                .Custom((value, context) =>
                {
                    var InvitationExists = dbContext.EventParticipant
                        .Any(e => e.Token == value);

                    if (InvitationExists != true)
                    {
                        context.AddFailure("Invitations", "Invitation with this token does not exist.");
                    }
                });
        }
    }
}