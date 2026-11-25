using System.ComponentModel.DataAnnotations;

namespace PersonalSpace.Api.Models;

public class Hit
{
  [Key]
  public long Id { get; set; }
  public DateTime SeenAtUtc { get; set; } = DateTime.UtcNow;
}
