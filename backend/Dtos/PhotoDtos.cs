namespace PersonalSpace.Api.Dtos;

public record ImageDto(string Url, int Width, int Height);
public record PhotoDto(Guid Id, ImageDto Thumb, ImageDto Full, DateTime CreatedAt);
