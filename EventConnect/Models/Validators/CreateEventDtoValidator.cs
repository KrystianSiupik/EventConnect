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
            RuleFor(x => x.GroupId)
                .Custom((value, context) =>
                {
                    if (value != null)
                    {
                        var GroupExists = dbContext.Groups
                            .Any(g => g.Id == value);

                        if (!GroupExists)
                        {
                            context.AddFailure("Groups", "Group does not exist.");
                        }
                    }
                });
        }
    }
}