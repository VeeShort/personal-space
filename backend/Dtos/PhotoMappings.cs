using PersonalSpace.Api.Models;

namespace PersonalSpace.Api.Dtos;

public static class PhotoMappings
{
  public static PhotoDto ToDto(this Photo p, string baseUrl) => new (
    p.Id,
    new ImageDto($"{baseUrl}/img/{p.Thumb.Filename}", p.Thumb.Width, p.Thumb.Height),
    new ImageDto($"{baseUrl}/img/{p.Full.Filename}", p.Full.Width, p.Full.Height),
    p.CreatedAt
  );
}
