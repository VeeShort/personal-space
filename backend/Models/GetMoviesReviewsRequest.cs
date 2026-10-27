namespace PersonalSpace.Api.Models;

public class GetMoviewsReviewsRequest
{
  public int? Page { get; set; } = 1;
  public int? PageSize { get; set; } = 25;
}
