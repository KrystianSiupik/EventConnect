using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;

namespace EventConnect.Middleware
{
	public class TokenRefreshMiddleware
	{
		private readonly RequestDelegate _next;
		private readonly AuthenticationSettings _authSettings;

		public TokenRefreshMiddleware(RequestDelegate next, AuthenticationSettings authSettings)
		{
			_next = next;
			_authSettings = authSettings;
		}

		public async Task InvokeAsync(HttpContext context, IServiceProvider serviceProvider)
		{
			using var scope = serviceProvider.CreateScope();
			var _dbContext = scope.ServiceProvider.GetRequiredService<AppDbContext>();

			var authHeader = context.Request.Headers["Authorization"].FirstOrDefault();
			if (authHeader != null && authHeader.StartsWith("Bearer "))
			{
				var token = authHeader.Substring("Bearer ".Length).Trim();

				if (IsTokenExpired(token))
				{
					var refreshToken = context.Request.Headers["Refresh-Token"].FirstOrDefault();

					if (!string.IsNullOrEmpty(refreshToken))
					{
						// Odśwież token
						var newAccessToken = RefreshAccessToken(token, refreshToken, _dbContext);
						if (newAccessToken != null)
						{
							// Dołącz nowy token do nagłówka odpowiedzi
							context.Response.Headers.Add("New-Access-Token", newAccessToken);
						}
						else
						{
							context.Response.StatusCode = 401;
							return; // Błąd autoryzacji
						}
					}
					else
					{
						context.Response.StatusCode = 401;
						return; // Brak Refresh Token
					}
				}
			}

			await _next(context);
		}

		private bool IsTokenExpired(string token)
		{
			try
			{
				var tokenHandler = new JwtSecurityTokenHandler();
				var jwtToken = tokenHandler.ReadJwtToken(token);

				return jwtToken.ValidTo < DateTime.UtcNow;
			}
			catch (Exception)
			{
				throw new SecurityTokenException("Invalid token");
				return true;
			}
		}


		private string RefreshAccessToken(string expiredToken, string refreshToken,AppDbContext _dbContext)
		{

			var tokenFromDb = _dbContext.RefreshTokens
				.Include(rt => rt.User)
				.FirstOrDefault(rt => rt.Token == refreshToken);

			if (tokenFromDb == null || tokenFromDb.ExpiryDate <= DateTime.UtcNow)
			{
				return null;
			}

			
			var user = tokenFromDb.User;

			
			var claims = new List<Claim>
			{
				new Claim(ClaimTypes.NameIdentifier, user.Id.ToString()),
				new Claim(ClaimTypes.Name, $"{user.FirstName} {user.LastName}"),
				new Claim(ClaimTypes.Role, user.Role.Name)
			};

			var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(_authSettings.JwtKey));
			var credentials = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);

			var newToken = new JwtSecurityToken(
				_authSettings.JwtIssuer,
				_authSettings.JwtIssuer,
				claims,
				expires: DateTime.UtcNow.AddMinutes(15), // Nowy Access Token jest ważny przez godzinę
				signingCredentials: credentials
			);

			return new JwtSecurityTokenHandler().WriteToken(newToken);
		}

	}

}
