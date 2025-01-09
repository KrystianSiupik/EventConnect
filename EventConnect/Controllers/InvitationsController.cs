using EventConnect.Models;
using EventConnect.Entities;
using EventConnect.Exceptions;
using EventConnect.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.IdentityModel.Tokens;

namespace EventConnect.Controllers
{
    [Route("api/[controller]")]
    [Authorize]
    [ApiController]
    public class InvitationsController : ControllerBase
    {
        private readonly IInvitationService _invitationService;

        public InvitationsController(IInvitationService invitationService)
        {
            _invitationService = invitationService;
        }

        // GET: .../api/invitations
        // GET: .../api/invitations?status={0 - pending, 1 - confirmed, 2 - declined}
        [Authorize]
        [HttpGet]
        public async Task<IActionResult> GetInvitations([FromQuery] ParticipationStatus? status)
        {
            List<InvitationDto>? invitationsDto;

            if (status != null)
            {
                invitationsDto = await _invitationService.GetInvitations(status.Value);
            }
            else
            {
                invitationsDto = await _invitationService.GetInvitations();
            }

            if (invitationsDto.IsNullOrEmpty())
            {
                return NotFound();
            }

            return Ok(invitationsDto);
        }

        // POST: .../api/invitations/create
        [Authorize]
        [HttpPost("create")]
        public async Task<ActionResult<EventDto>> CreateInvitation([FromBody] CreateInvitationDto dto)
        {
            try {
                string url = await _invitationService.CreateInvitation(dto);

                return Ok(url);
            }
            catch (UnauthorizedAccessException ex)
            {
                return Unauthorized(ex.Message);
            }
            catch (BadRequestException ex)
            {
                return BadRequest(ex.Message);
            }
        }


        // PUT: .../api/invitations/{string}/accept
        [Authorize]
        [HttpPut("{token}/accept")]
        public async Task<IActionResult> AcceptInvitation([FromRoute] UpdateInvitationDto dto)
        {
            var result = await _invitationService.ChangeParticipationStatus(ParticipationStatus.Confirmed, dto.Token);

            if (result == false)
            {
                return NotFound(); // Participation status has not changed
            }

            return NoContent(); // Participation status has changed
        }


        // PUT: .../api/invitations/{string}/decline
        [Authorize]
        [HttpPut("{token}/decline")]
        public async Task<IActionResult> DeclineInvitation([FromRoute] UpdateInvitationDto dto)
        {
            var result = await _invitationService.ChangeParticipationStatus(ParticipationStatus.Declined, dto.Token);

            if (result == false)
            {
                return NotFound(); // Participation status has not changed
            }

            return NoContent(); // Participation status has changed
        }
    }
}
