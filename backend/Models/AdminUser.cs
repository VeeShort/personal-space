namespace PersonalSpace.Api.Models;

public class AdminUser
{
  public Guid Id { get; set; } = Guid.CreateVersion7();
  public string Username { get; set; } = "";
  public string PasswordHash { get; set; } = "";
}
