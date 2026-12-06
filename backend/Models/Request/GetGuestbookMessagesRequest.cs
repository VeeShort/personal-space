namespace PersonalSpace.Api.Models.Request;

public class GetGuestbookMessagesRequest
{
  public int? Page { get; set; } = 1;
  public int? PageSize { get; set; } = 25;
}
