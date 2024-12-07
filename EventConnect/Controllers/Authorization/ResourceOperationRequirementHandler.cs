using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;

namespace EventConnect.Controllers.Authorization
{
	public class ResourceOperationRequirementHandler : AuthorizationHandler<ResourceOperationRequirement, Event>
	{
		public ResourceOperationRequirementHandler()
		{
		}

		protected override Task HandleRequirementAsync(AuthorizationHandlerContext context, ResourceOperationRequirement requirement,
			Event _event)
		{
			if(requirement.ResourceOperation == ResourceOperation.Read || requirement.ResourceOperation == ResourceOperation.Create)
			{
				context.Succeed(requirement);
			}

			var userId = context.User.FindFirst(c => c.Type == ClaimTypes.NameIdentifier).Value;

			if (_event.OrganizerId == int.Parse(userId))
			{
				context.Succeed(requirement);
			}

			return Task.CompletedTask;
		}
	}
}
