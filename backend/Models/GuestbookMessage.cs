using System.ComponentModel.DataAnnotations;

namespace PersonalSpace.Api.Models;

public class GuestbookMessage
{
  public Guid Id { get; set; } = Guid.CreateVersion7();
  public string Username { get; set; } = "Anonymous";
  public string Message { get; set; } = "";
  public string Website { get; set; } = "";
  public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}
