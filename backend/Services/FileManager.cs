namespace PersonalSpace.Api.Services;

public class FileManager
{
  public void DeleteFiles(string directory, string searchPattern)
  {
    foreach (var file in Directory.EnumerateFiles(directory, searchPattern))
      File.Delete(file);
  }
}
