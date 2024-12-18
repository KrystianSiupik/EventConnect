using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;

namespace EventConnect.Controllers.Authorization
{
    public class ResourceOperationRequirementHandler : AuthorizationHandler<ResourceOperationRequirement, Event>
    {
        public ResourceOperationRequirementHandler()
        {
        }

        protected override Task HandleRequirementAsync(AuthorizationHandlerContext context, ResourceOperationRequirement requirement, Event _event)
        {
            int uid = int.Parse(context.User.FindFirst(c => c.Type == ClaimTypes.NameIdentifier).Value);

            // Read && Create
            if (requirement.ResourceOperation == ResourceOperation.Read || requirement.ResourceOperation == ResourceOperation.Create)
			{
                if (_event.Group != null)
                {
                    if (_event.Group.UserGroups.Any(x => x.UserId == uid))
                    {
                        context.Succeed(requirement);
                    }
                    else
                    {
                        context.Fail(new AuthorizationFailureReason(this, "User does not belong to the specified group. Event cannot be created / shown"));
                    }
                }
                else
                {
                    context.Succeed(requirement);
                }
            }

			// Update & Delete
            else if (requirement.ResourceOperation == ResourceOperation.Update || requirement.ResourceOperation == ResourceOperation.Delete)
            {
                if (_event.OrganizerId == uid)
                {
                    context.Succeed(requirement);
                }
                else
                {
                    context.Fail(new AuthorizationFailureReason(this, "User is not the organizer of this event. Event cannot be updated / deleted"));
                }
            }

			return Task.CompletedTask;
		}
	}
}
