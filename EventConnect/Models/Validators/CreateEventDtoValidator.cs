using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using FluentValidation;

namespace EventConnect.Models.Validators
{
    public class CreateEventDtoValidator : AbstractValidator<CreateEventDto>
    {
        public CreateEventDtoValidator(AppDbContext dbContext)
        {
            RuleFor(x => x.PriceOfEntry)
                .GreaterThanOrEqualTo(0);

            RuleFor(x => x.Categories)
                .Custom((value, context) =>
                {
                    if (value != null && value.Any())
                    {
                        var categoryIdsInDb = dbContext.Hobbies
                            .Where(h => value.Contains(h.Id))
                            .Select(h => h.Id)
                            .ToList();

                        if (categoryIdsInDb.Count != value.Count)
                        {
                            context.AddFailure("Categories", "One or more hobbies do not exist.");
                        }
                    }
                });

            RuleFor(x => x.OrganizerId)
                .Custom((value, context) =>
                {
                    var Organizer = dbContext.Users.Find(value);
                    if (Organizer == null)
                    {
                        context.AddFailure("Organizer", "User does not exist");
                    }
                });

            RuleFor(x => x.LocalizationId)
                .Custom((value, context) => 
                {
                    var localization = dbContext.Localizations.Find(value);
                    if (localization == null) {
                        context.AddFailure("Localization", "Localization does not exist");
                    }
                });
        }
    }
}