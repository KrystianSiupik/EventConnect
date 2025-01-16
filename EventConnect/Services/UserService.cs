using EventConnect.DTOs;
using EventConnect.Entities;
using Microsoft.EntityFrameworkCore;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;


namespace EventConnect.Services;
 public interface IUserService
    {
        Task<List<UserDto>> GetAllUsersAsync();

        Task<User> GetUserByIdAsync(int userId);

        Task<UserDetailsDto> UpdateUserAsync(int userId, UpdateUserDto updateUserDto);

        Task<User> DeleteUserAsync(int userId);
    }


public class UserService : IUserService
    {
        private readonly AppDbContext _context;

        // Konstruktor przyjmujący AppDbContext
        public UserService(AppDbContext context)
        {
            _context = context;
        }

        // Metoda do pobrania wszystkich użytkowników
        public async Task<List<UserDto>> GetAllUsersAsync()
        {
            var users = await _context.Users.ToListAsync();
            
            return users.Select(user => new UserDto
            {
                Id = user.Id,
                Email = user.Email,
                FirstName = user.FirstName,
                LastName = user.LastName,
            }).ToList();
        }


        // Metoda do pobrania użytkownika po jego ID
        public async Task<User> GetUserByIdAsync(int userId)
        {
            var user = await _context.Users
                .Include(u => u.Hobbies)
                .Include(u => u.OrganizedEvents)
                .Include(u => u.UserGroups)  // Ładowanie powiązanych grup
                .ThenInclude(ug => ug.Group) // Ładowanie szczegółów grupy
                .FirstOrDefaultAsync(u => u.Id == userId);

            return user;
        }

	// Metoda do aktualizacji użytkownika
	public async Task<UserDetailsDto> UpdateUserAsync(int userId, UpdateUserDto updateUserDto)
	{
		// Pobieranie użytkownika z bazy danych na podstawie userId
		var user = await _context.Users.FindAsync(userId);
		if (user == null)
		{
			throw new Exception("User not found");
		}

		// Aktualizowanie tylko tych pól, które są ustawione w DTO (poza emailem)
		if (!string.IsNullOrWhiteSpace(updateUserDto.FirstName))
		{
			user.FirstName = updateUserDto.FirstName;
		}

		if (!string.IsNullOrWhiteSpace(updateUserDto.LastName))
		{
			user.LastName = updateUserDto.LastName;
		}

		if (updateUserDto.DateOfBirth.HasValue)
		{
			user.DateOfBirth = updateUserDto.DateOfBirth.Value;
		}

		if (updateUserDto.Address != null)
		{
			user.Address = updateUserDto.Address; // Obsługa adresu, jeśli istnieje taka właściwość w modelu User
		}

		// Zapisz zmiany w bazie danych
		_context.Users.Update(user);
		await _context.SaveChangesAsync();

		var userDetailsDto = new UserDetailsDto
		{
			Id = user.Id,
			Email = user.Email,
			FirstName = user.FirstName,
			LastName = user.LastName,
			Description = user.Description ?? "Brak opisu",
			IsFirstLogin = user.IsFirstLogin,
			IsEmailConfirmed = user.IsEmailConfirmed,

			Hobbies = user.Hobbies?.Select(h => new HobbyDto
			{
				Id = h.Id,
				Name = h.Name
			}).ToList() ?? new List<HobbyDto>(),

			OrganizedEvents = user.OrganizedEvents?.Select(e => new EventDto
			{
				Id = e.Id,
				Name = e.Name,
				StartDate = e.StartDate,
				EndDate = e.EndDate
			}).ToList() ?? new List<EventDto>(),

			UserGroups = user.UserGroups?.Select(ug => new GroupDto
			{
				Id = ug.Group.Id,
				Name = ug.Group.Name,
				Description = ug.Group.Description
			}).ToList() ?? new List<GroupDto>()
		};


		return userDetailsDto;
	}


	// Metoda do usunięcia użytkownika
	public async Task<User> DeleteUserAsync(int userId)
        {
            var user = await _context.Users.FirstOrDefaultAsync(u => u.Id == userId);
            if (user == null)
            {
                return null; // Użytkownik nie istnieje
            }

            _context.Users.Remove(user);
            await _context.SaveChangesAsync();

            return user;
        }
    }
