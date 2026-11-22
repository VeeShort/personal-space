using System.ComponentModel.DataAnnotations;

namespace PersonalSpace.Api.Models;

public class Visitor
{
  [Key]
  [MaxLength(64)]
  public required string IpHash { get; set; } = "";
  public DateTime FirstSeenUtc { get; set; } = DateTime.UtcNow;
}
