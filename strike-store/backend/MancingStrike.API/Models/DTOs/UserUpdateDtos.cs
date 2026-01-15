namespace MancingStrike.API.Models.DTOs
{
    public class UpdateProfileDto
    {
        public string? Name { get; set; }
    }

    public class UpdatePasswordDto
    {
        public string? CurrentPassword { get; set; }
        public string? NewPassword { get; set; }
    }
}
