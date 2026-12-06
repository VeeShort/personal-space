using NetVips;
using PersonalSpace.Api.Models;

namespace PersonalSpace.Api.Services;

public class ImageResizer
{
  /// <summary>
  /// Resize the image and save it as a jpeg at provided path
  /// </summary>
  /// <param name="id"></param>
  /// <param name="image"></param>
  /// <param name="maxSide"></param>
  /// <param name="ct"></param>
  /// <returns></returns>
  public async Task<ImageVariant> SaveResizedAsync(string sourcePath, int maxSide, string directory, Guid id)
  {
    var filename = $"{id}-{maxSide}.jpg";
    var path = Path.Combine(directory, filename);

    Directory.CreateDirectory(directory);

    using var image = Image.Thumbnail(sourcePath, maxSide, height: maxSide, size: Enums.Size.Down);

    image.Jpegsave(path, q: 80, keep: Enums.ForeignKeep.None);

    long bytes = new FileInfo(path).Length;

    return new ImageVariant
    {
      Filename = filename,
      Width = image.Width,
      Height = image.Height,
      Bytes = bytes
    };
  }
}
