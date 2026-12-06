using System.ComponentModel.DataAnnotations;

namespace PersonalSpace.Api.Models.Request;

public class CreateGuestbookMessageRequest
{
  [StringLength(64)]
  public string Username { get; set; } = "Anonymous";

  [Required, StringLength(255)]
  public string Message { get; set; } = "";

  [StringLength(128)]
  public string Website { get; set; } = "";
}
