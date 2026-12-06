namespace PersonalSpace.Api.Models;

public class Photo
{
  public Guid Id { get; set; } = Guid.CreateVersion7();
  public ImageVariant Thumb { get; set; } = new();
  public ImageVariant Full { get; set; } = new();
  public DateTime CreatedAt { get; set; } = DateTime.Now;
}

public class ImageVariant
{
  public string Filename { get; set; } = "";
  public long Bytes { get; set; }
  public int Width { get; set; }
  public int Height { get; set; }
}
