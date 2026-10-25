using System.ComponentModel.DataAnnotations;

namespace PersonalSpace.Api.Models;

public class CreateMovieReviewRequest
{
  [Required]
  [MaxLength(120)]
  public string Title { get; set; } = string.Empty;

  [Range(1800, 3000, ErrorMessage = "Invalid year")]
  public int Year { get; set; } = 0;

  [Range(1, 10, ErrorMessage = "Rating must be between 1 and 10")]
  public int Rating { get; set; } = 0;

  [MaxLength(256)]
  public string Text { get; set; } = string.Empty;
}
