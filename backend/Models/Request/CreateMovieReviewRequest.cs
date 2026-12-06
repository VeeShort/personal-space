using System.ComponentModel.DataAnnotations;

namespace PersonalSpace.Api.Models.Request;

public class CreateMovieReviewRequest
{
  [Required]
  [MaxLength(120)]
  public string Title { get; set; } = string.Empty;

  [Required]
  [Range(1800, 3000, ErrorMessage = "Invalid year")]
  public int YearReleased { get; set; }

  [Required]
  [Range(1, 10, ErrorMessage = "Rating must be between 1 and 10")]
  public int Rating { get; set; }

  [MaxLength(256)]
  public string Text { get; set; } = string.Empty;

  public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}
