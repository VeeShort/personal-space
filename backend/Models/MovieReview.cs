namespace PersonalSpace.Api.Models;

public class MovieReview
{
  public Guid Id { get; set; } = Guid.CreateVersion7();
  public string Title { get; set; } = string.Empty;
  public int Year { get; set; } = 0;
  public int Rating { get; set; } = 0;
  public string Text { get; set; } = string.Empty;
  public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
}
