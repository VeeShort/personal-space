using System.ComponentModel.DataAnnotations;

namespace PersonalSpace.Api.Models;

public class Hit
{
  [Key]
  public DateOnly Date { get; set; }
  public int Count { get; set; }
}
