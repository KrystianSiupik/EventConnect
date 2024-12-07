using EventConnect.DTOs;
using EventConnect.Entities;
using Microsoft.EntityFrameworkCore;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;


namespace EventConnect.Services;
 public interface IUserService
    {
        // Metoda do pobrania wszystkich użytkowników
        Task<List<User>> GetAllUsersAsync();

        // Metoda do pobrania użytkownika po jego ID
        Task<User> GetUserByIdAsync(int userId);

        // Metoda do aktualizacji użytkownika
        Task<User> UpdateUserAsync(int userId, UpdateUserDto updateUserDto);

        // Metoda do usunięcia użytkownika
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
        public async Task<List<User>> GetAllUsersAsync()
        {
            return await _context.Users.Include(u => u.Address).ToListAsync();
        }

        // Metoda do pobrania użytkownika po jego ID
        public async Task<User> GetUserByIdAsync(int userId)
        {
            return await _context.Users.Include(u => u.Address).FirstOrDefaultAsync(u => u.Id == userId);
        }

        // Metoda do aktualizacji użytkownika
        public async Task<User> UpdateUserAsync(int userId, UpdateUserDto updateUserDto)
        {
            // Pobieranie użytkownika z bazy danych na podstawie userId
            var user = await _context.Users.FindAsync(userId);
            if (user == null)
            {
                throw new Exception("User not found");
            }

            // Aktualizowanie danych użytkownika
            user.FirstName = updateUserDto.FirstName;
            user.LastName = updateUserDto.LastName;
            user.Email = updateUserDto.Email;
            user.DateOfBirth = updateUserDto.DateOfBirth;

            // Zapisz zmiany w bazie danych
            _context.Users.Update(user);
            await _context.SaveChangesAsync();

            return user;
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
