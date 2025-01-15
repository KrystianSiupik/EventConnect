using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using EventConnect.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Identity;
using EventConnect.Services;
using Microsoft.AspNetCore.Authorization;
using System.Security.Claims;
using Microsoft.EntityFrameworkCore;

namespace EventConnect.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AccountController : ControllerBase
    {
        private readonly IAccountService _accountService;
        public AccountController(IAccountService accountService)
        {
            _accountService = accountService;
        }

        [AllowAnonymous]
        [HttpPost("register")]
        public async Task<ActionResult> RegisterUser([FromBody] RegisterUserDto dto)
        {
            await _accountService.RegisterUser(dto);
            return Ok("Registration successful. Please check your email to confirm your account.");
        }

		[AllowAnonymous]
		[HttpPost("login")]
		public ActionResult Login([FromBody] LoginDto dto)
		{
			dynamic tokenData = _accountService.GenerateJwt(dto); // Zwróci oba tokeny: access i refresh

			return Ok(new
			{
				AccessToken = tokenData.AccessToken,
				RefreshToken = tokenData.RefreshToken
			});
		}


		[AllowAnonymous]
        [HttpPost("google-login")]
        public async Task<ActionResult> GoogleLogin([FromBody] GoogleLoginDto dto)
        {
            var payload = await _accountService.VerifyGoogleToken(dto.Token);
            if (payload == null)
            {
                return Unauthorized("Invalid Google token.");
            }

            var token = _accountService.GenerateJwtForGoogleUser(payload);
            return Ok(new { token });
        }

        [Authorize]
        [HttpPost("assign-hobbies-and-description")]
        public async Task<ActionResult> AssignHobbiesAndDescription([FromBody] AssignHobbiesAndDescriptionDto dto)
        {
            var userId = int.Parse(User.FindFirst(ClaimTypes.NameIdentifier).Value);
            var result = await _accountService.AssignHobbiesAndDescription(userId, dto.HobbyIds, dto.Description);
            return Ok(new { isFirstLogin = !result });
        }

        [AllowAnonymous]
        [HttpGet("confirm-email")]
        public async Task<IActionResult> ConfirmEmail(string token, string email)
        {
            var result = await _accountService.ConfirmEmail(token, email);
            if (result)
            {
                return Ok("Email confirmed successfully.");
            }
            else
            {
                return BadRequest("Email confirmation failed.");
            }
        }

        [HttpPost("request-password-reset")]
        public async Task<ActionResult> RequestPasswordReset([FromBody] RequestPasswordResetDto dto)
        {
            await _accountService.GeneratePasswordResetToken(dto.Email);
            return Ok("Password reset email sent.");
        }

        [HttpPost("reset-password")]
        public async Task<ActionResult> ResetPassword([FromBody] ResetPasswordDto dto)
        {
            var result = await _accountService.ResetPassword(dto.Token, dto.Email, dto.NewPassword, dto.ConfirmPassword);
            if (result)
            {
                return Ok("Password reset successful.");
            }
            else
            {
                return BadRequest("Password reset failed.");
            }
        }
    }
}
