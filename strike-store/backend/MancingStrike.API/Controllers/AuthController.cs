using Microsoft.AspNetCore.Mvc;
using MongoDB.Driver;
using BCrypt.Net;
using MancingStrike.API.Models;
using MancingStrike.API.Models.DTOs;
using MancingStrike.API.Services;
using Microsoft.AspNetCore.Authorization;

namespace MancingStrike.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AuthController : ControllerBase
    {
        private readonly MongoDBService _mongoService;
        private readonly JwtService _jwtService;

        public AuthController(MongoDBService mongoService, JwtService jwtService)
        {
            _mongoService = mongoService;
            _jwtService = jwtService;
        }

        [HttpPost("register")]
        public async Task<IActionResult> Register([FromBody] RegisterDto dto)
        {
            var existingUser = await _mongoService.Users
                .Find(u => u.Email == dto.Email).FirstOrDefaultAsync();

            if (existingUser != null)
                return BadRequest(new { message = "Email sudah terdaftar" });

            var user = new User
            {
                Name = dto.Name,
                Email = dto.Email,
                PasswordHash = BCrypt.Net.BCrypt.HashPassword(dto.Password),
                Role = "customer",
                CreatedAt = DateTime.UtcNow
            };

            await _mongoService.Users.InsertOneAsync(user);

            var token = _jwtService.GenerateToken(user);

            return Ok(new
            {
                message = "Registrasi berhasil",
                token,
                user = new { user.Id, user.Name, user.Email, user.Role }
            });
        }

        [HttpPost("login")]
        public async Task<IActionResult> Login([FromBody] LoginDto dto)
        {
            var user = await _mongoService.Users
                .Find(u => u.Email == dto.Email).FirstOrDefaultAsync();

            if (user == null)
                return Unauthorized(new { message = "Email atau password salah" });

            if (!BCrypt.Net.BCrypt.Verify(dto.Password, user.PasswordHash))
                return Unauthorized(new { message = "Email atau password salah" });

            var token = _jwtService.GenerateToken(user);

            return Ok(new
            {
                message = "Login berhasil",
                token,
                user = new { user.Id, user.Name, user.Email, user.Role }
            });
        }

        [Authorize]
        [HttpPut("profile")]
        public async Task<IActionResult> UpdateProfile([FromBody] UpdateProfileDto dto)
        {
            var userId = User.FindFirst(System.Security.Claims.ClaimTypes.NameIdentifier)?.Value;
            if (string.IsNullOrEmpty(userId)) return Unauthorized();

            if (string.IsNullOrWhiteSpace(dto.Name))
                return BadRequest(new { message = "Nama tidak boleh kosong" });

            var update = Builders<User>.Update.Set(u => u.Name, dto.Name);
            var result = await _mongoService.Users.UpdateOneAsync(u => u.Id == userId, update);

            if (result.MatchedCount == 0) return NotFound(new { message = "User not found" });

            return Ok(new { message = "Profil berhasil diperbarui" });
        }

        [Authorize]
        [HttpPut("password")]
        public async Task<IActionResult> UpdatePassword([FromBody] UpdatePasswordDto dto)
        {
            var userId = User.FindFirst(System.Security.Claims.ClaimTypes.NameIdentifier)?.Value;
            if (string.IsNullOrEmpty(userId)) return Unauthorized();

            if (string.IsNullOrEmpty(dto.CurrentPassword) || string.IsNullOrEmpty(dto.NewPassword))
                return BadRequest(new { message = "Password tidak boleh kosong" });

            var user = await _mongoService.Users.Find(u => u.Id == userId).FirstOrDefaultAsync();
            if (user == null) return NotFound(new { message = "User not found" });

            if (!BCrypt.Net.BCrypt.Verify(dto.CurrentPassword, user.PasswordHash))
                return BadRequest(new { message = "Password lama salah" });

            var newHash = BCrypt.Net.BCrypt.HashPassword(dto.NewPassword);
            var update = Builders<User>.Update.Set(u => u.PasswordHash, newHash);
            
            await _mongoService.Users.UpdateOneAsync(u => u.Id == userId, update);

            return Ok(new { message = "Password berhasil diubah" });
        }

        [Authorize]
        [HttpDelete("account")]
        public async Task<IActionResult> DeleteAccount()
        {
            var userId = User.FindFirst(System.Security.Claims.ClaimTypes.NameIdentifier)?.Value;
            if (string.IsNullOrEmpty(userId)) return Unauthorized();

            var result = await _mongoService.Users.DeleteOneAsync(u => u.Id == userId);
            
            if (result.DeletedCount == 0) return NotFound(new { message = "User not found" });

            return Ok(new { message = "Akun berhasil dihapus" });
        }
    }
}
