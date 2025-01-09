using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using EventConnect.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Http.HttpResults;
using System.Security.Claims;
using Microsoft.EntityFrameworkCore;
using System.IdentityModel.Tokens.Jwt;
using Microsoft.IdentityModel.Tokens;
using System.Text;
using EventConnect.Exceptions;
using Google.Apis.Auth;
using Azure.Core;
using Microsoft.AspNetCore.Components;
using Org.BouncyCastle.Crypto.Parameters;
using System.Security.Cryptography;
using EventConnect.Entities;

namespace EventConnect.Services
{
    public interface IAccountService
    {
        public object GenerateJwt(LoginDto dto);
        public Task RegisterUser(RegisterUserDto dto);
        public Task<bool> AssignHobbiesAndDescription(int userId, List<int> hobbyIds, string description);
        public Task<GoogleJsonWebSignature.Payload> VerifyGoogleToken(string token);
        public Task<string> GenerateJwtForGoogleUser(GoogleJsonWebSignature.Payload payload);
        public Task<bool> ConfirmEmail(string token, string email);
        public Task<string> GeneratePasswordResetToken(string email);
        public Task<bool> ResetPassword(string token, string email, string newPassword, string confirmPassword);

    }

    public class AccountService : IAccountService
    {
        private readonly AppDbContext _dbContext;
        private readonly IPasswordHasher<User> _passwordHasher;
        private readonly AuthenticationSettings _authenticationSettings;
        private readonly NavigationManager _navigationManager;
        private readonly IEmailService _emailService;
        private readonly IUserContextService _userContextService;

        public AccountService(AppDbContext dbContext, IPasswordHasher<User> passwordHasher, AuthenticationSettings authenticationSettings, NavigationManager navigationManager, IEmailService emailService, IUserContextService userContextService)
        {
            _authenticationSettings = authenticationSettings;
            _passwordHasher = passwordHasher;
            _dbContext = dbContext;
            _navigationManager = navigationManager;
            _emailService = emailService;
            _userContextService = userContextService;
        }

        public async Task<GoogleJsonWebSignature.Payload> VerifyGoogleToken(string token)
        {
            var settings = new GoogleJsonWebSignature.ValidationSettings()
            {
                Audience = new List<string>() { _authenticationSettings.GoogleClientId }
            };
            var payload = await GoogleJsonWebSignature.ValidateAsync(token, settings);
            return payload;
        }
        public async Task<string> GenerateJwtForGoogleUser(GoogleJsonWebSignature.Payload payload)
        {
            var user = await _dbContext.Users
                .Include(u => u.Role)
                .FirstOrDefaultAsync(u => u.Email == payload.Email);
            if (user == null)
            {
                // Jeśli użytkownik nie istnieje, utwórz nowego użytkownika
                user = new User
                {
                    Email = payload.Email,
                    FirstName = payload.GivenName,
                    LastName = payload.FamilyName,
                    RoleId = 1, // Domyślna rola, zmień według potrzeb
                    IsFirstLogin = true
                };
                _dbContext.Users.Add(user);
                await _dbContext.SaveChangesAsync();
            }
            var claims = new List<Claim>
        {
            new Claim(ClaimTypes.NameIdentifier, user.Id.ToString()),
            new Claim(ClaimTypes.Name, $"{user.FirstName} {user.LastName}"),
            new Claim(ClaimTypes.Role, $"{user.Role.Name}")
        };

            var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(_authenticationSettings.JwtKey));
            var cred = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);
            var expires = DateTime.Now.AddHours(_authenticationSettings.JwtExpireHours);
            var token = new JwtSecurityToken(
                _authenticationSettings.JwtIssuer,
                _authenticationSettings.JwtIssuer,
                claims,
                expires: expires,
                signingCredentials: cred);
            var tokenHandler = new JwtSecurityTokenHandler();
            return tokenHandler.WriteToken(token);
        }
		public object GenerateJwt(LoginDto dto)
		{
			// Pobierz użytkownika z bazy danych
			var user = _dbContext.Users
				.Include(u => u.Role)
				.FirstOrDefault(u => u.Email == dto.Email);

			if (user == null)
			{
				throw new BadRequestException("Invalid username or password");
			}

			if (!user.IsEmailConfirmed)
			{
				throw new ForbiddenException();
			}

			// Sprawdź poprawność hasła
			var result = _passwordHasher.VerifyHashedPassword(user, user.PasswordHash, dto.Password);
			if (result == PasswordVerificationResult.Failed)
			{
				throw new BadRequestException("Invalid username or password");
			}

			// Przygotuj roszczenia (claims) do tokenu
			var claims = new List<Claim>
			{
				new Claim(ClaimTypes.NameIdentifier, user.Id.ToString()),
				new Claim(ClaimTypes.Name, $"{user.FirstName} {user.LastName}"),
				new Claim(ClaimTypes.Role, user.Role.Name)
			};

			// Klucz i poświadczenia do podpisania tokenu
			var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(_authenticationSettings.JwtKey));
			var cred = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);

			// Ustaw ważność tokenu (czas życia access tokenu)
			var expires = DateTime.Now.AddMinutes(_authenticationSettings.JwtExpireHours);

			// Utwórz token dostępu (access token)
			var token = new JwtSecurityToken(
				issuer: _authenticationSettings.JwtIssuer,
				audience: _authenticationSettings.JwtIssuer,
				claims: claims,
				expires: expires,
				signingCredentials: cred
			);

			// Wygeneruj odświeżający token (refresh token)
			var refreshToken = GenerateRefreshToken();

			// Zapisz refresh token w bazie lub go zaktualizuj
			var userRefreshToken = _dbContext.RefreshTokens.FirstOrDefault(rt => rt.UserId == user.Id);
			if (userRefreshToken == null)
			{
				_dbContext.RefreshTokens.Add(new RefreshToken
				{
					Token = refreshToken,
					ExpiryDate = DateTime.Now.AddDays(7),
					UserId = user.Id
				});
			}
			else
			{
				userRefreshToken.Token = refreshToken;
				userRefreshToken.ExpiryDate = DateTime.Now.AddDays(7);
			}

			_dbContext.SaveChanges();

			// Zwróć oba tokeny w odpowiedzi
			return new
			{
				AccessToken = new JwtSecurityTokenHandler().WriteToken(token),
				RefreshToken = refreshToken
			};
		}


		public async Task RegisterUser(RegisterUserDto dto)
        {
            var newUser = new User()
            {
                Email = dto.Email,
                FirstName = dto.FirstName,
                LastName = dto.LastName,
                RoleId = dto.RoleId,
                IsFirstLogin = true,
                IsEmailConfirmed = false
            };

            var hashPassword = _passwordHasher.HashPassword(newUser, dto.Password);
            newUser.PasswordHash = hashPassword;

            _dbContext.Users.Add(newUser);
            await _dbContext.SaveChangesAsync();

            // Wysyłanie e-maila z linkiem weryfikacyjnym
            await SendVerificationEmail(newUser);
        }
        private async Task SendVerificationEmail(User user)
        {
            var token = GenerateEmailConfirmationToken(user);
            var confirmationLink = $"https://localhost:7127/api/account/confirm-email?token={token}&email={user.Email}";

            await _emailService.SendEmailAsync(user.Email, "Confirm your email", $"Please confirm your email by clicking this link: <a href=\"{confirmationLink}\">Confirm Email</a>");
        }
        private string GenerateEmailConfirmationToken(User user)
        {
            var tokenHandler = new JwtSecurityTokenHandler();
            var key = Encoding.ASCII.GetBytes(_authenticationSettings.JwtKey);
            var tokenDescriptor = new SecurityTokenDescriptor
            {
                Subject = new ClaimsIdentity(new Claim[]
                {
            new Claim(ClaimTypes.NameIdentifier, user.Id.ToString()),
            new Claim(ClaimTypes.Email, user.Email)
                }),
                Expires = DateTime.Now.AddHours(24),
                SigningCredentials = new SigningCredentials(new SymmetricSecurityKey(key), SecurityAlgorithms.HmacSha256Signature)
            };
            var token = tokenHandler.CreateToken(tokenDescriptor);
            return tokenHandler.WriteToken(token);
        }

        public async Task<bool> ConfirmEmail(string token, string email)
        {
            var tokenHandler = new JwtSecurityTokenHandler();
            var key = Encoding.ASCII.GetBytes(_authenticationSettings.JwtKey);

            var validationParameters = new TokenValidationParameters
            {
                IssuerSigningKey = new SymmetricSecurityKey(key),
                ValidateAudience = false,
                ValidateIssuer = false,
                ClockSkew = TimeSpan.Zero
            };

            try
            {
                var principal = tokenHandler.ValidateToken(token, validationParameters, out SecurityToken validatedToken);
                var userIdClaim = principal.FindFirst(ClaimTypes.NameIdentifier)?.Value;

                Console.WriteLine($"Token: {token}");
                Console.WriteLine($"UserIdClaim: {userIdClaim}");

                if (string.IsNullOrEmpty(userIdClaim) || !int.TryParse(userIdClaim, out var userId))
                {
                    Console.WriteLine("Invalid user ID in token.");
                    return false;
                }

                var user = await _dbContext.Users.FindAsync(userId);
                if (user == null || user.Email != email)
                {
                    Console.WriteLine("User not found or email mismatch.");
                    return false;
                }

                user.IsEmailConfirmed = true;
                await _dbContext.SaveChangesAsync();

                return true;
            }
            catch (Exception ex)
            {
                Console.WriteLine($"Error in ConfirmEmail: {ex.Message}");
                return false;
            }
        }


        public async Task<bool> AssignHobbiesAndDescription(int userId, List<int> hobbyIds, string description)
        {
            try
            {
                var user = await _dbContext.Users.Include(u => u.Hobbies).FirstOrDefaultAsync(u => u.Id == userId);
                if (user == null)
                {
                    throw new NotFoundException("User not found");
                }

                if (!user.IsFirstLogin)
                {
                    throw new InvalidOperationException("Hobbies and description can only be assigned during the first login");
                }

                if (hobbyIds != null && hobbyIds.Any())
                {
                    var hobbies = await _dbContext.Hobbies.Where(h => hobbyIds.Contains(h.Id)).ToListAsync();
                    user.Hobbies = hobbies;
                }

                if (!string.IsNullOrEmpty(description))
                {
                    user.Description = description;
                }

                user.IsFirstLogin = false;

                await _dbContext.SaveChangesAsync();

                return true;
            }
            catch (Exception ex)
            {
                Console.WriteLine("Error in AssignHobbiesAndDescription: " + ex.Message);
                throw;
            }
        }

        public async Task<string> GeneratePasswordResetToken(string email)
        {
            var user = await _dbContext.Users.FirstOrDefaultAsync(u => u.Email == email);
            if (user == null)
            {
                throw new NotFoundException("User not found");
            }

            var token = GeneratePasswordResetToken(user);
            await SendPasswordResetEmail(user, token);
            return token;
        }

        private string GeneratePasswordResetToken(User user)
        {
            var tokenHandler = new JwtSecurityTokenHandler();
            var key = Encoding.ASCII.GetBytes(_authenticationSettings.JwtKey);
            var tokenDescriptor = new SecurityTokenDescriptor
            {
                Subject = new ClaimsIdentity(new Claim[]
                {
                new Claim(ClaimTypes.NameIdentifier, user.Id.ToString()),
                new Claim(ClaimTypes.Email, user.Email)
                }),
                Expires = DateTime.Now.AddHours(1),
                SigningCredentials = new SigningCredentials(new SymmetricSecurityKey(key), SecurityAlgorithms.HmacSha256Signature)
            };
            var token = tokenHandler.CreateToken(tokenDescriptor);
            return tokenHandler.WriteToken(token);
        }

        private async Task SendPasswordResetEmail(User user, string token)
        {
            var resetLink = $"https://localhost:44475/reset-password?token={token}&email={user.Email}";
            await _emailService.SendEmailAsync(user.Email, "Reset your password", $"Please reset your password by clicking this link: <a href=\"{resetLink}\">Reset Password</a>");
        }

        public async Task<bool> ResetPassword(string token, string email, string newPassword, string confirmPassword)
        {
            if (newPassword != confirmPassword)
            {
                Console.WriteLine("Passwords do not match.");
                return false;
            }

            var tokenHandler = new JwtSecurityTokenHandler();
            var key = Encoding.ASCII.GetBytes(_authenticationSettings.JwtKey);

            var validationParameters = new TokenValidationParameters
            {
                IssuerSigningKey = new SymmetricSecurityKey(key),
                ValidateAudience = false,
                ValidateIssuer = false,
                ClockSkew = TimeSpan.Zero
            };

            try
            {
                var principal = tokenHandler.ValidateToken(token, validationParameters, out SecurityToken validatedToken);
                var userIdClaim = principal.FindFirst(ClaimTypes.NameIdentifier)?.Value;

                if (string.IsNullOrEmpty(userIdClaim) || !int.TryParse(userIdClaim, out var userId))
                {
                    Console.WriteLine("Invalid user ID in token.");
                    return false;
                }

                var user = await _dbContext.Users.FindAsync(userId);
                if (user == null || user.Email != email)
                {
                    Console.WriteLine("User not found or email mismatch.");
                    return false;
                }

                user.PasswordHash = _passwordHasher.HashPassword(user, newPassword);
                await _dbContext.SaveChangesAsync();

                return true;
            }
            catch (Exception ex)
            {
                Console.WriteLine($"Error in ResetPassword: {ex.Message}");
                return false;
            }
        }

		private string GenerateRefreshToken()
		{
			var randomNumber = new byte[32];
			using (var rng = RandomNumberGenerator.Create())
			{
				rng.GetBytes(randomNumber);
			}
			return Convert.ToBase64String(randomNumber);
		}

	}
}
