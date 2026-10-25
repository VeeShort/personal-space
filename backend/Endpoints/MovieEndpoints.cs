namespace PersonalSpace.Api.Endpoints;

public static class MovieEndpoints
{
  public static void MapMovieEndpoints(this WebApplication app)
  {
    var group = app.MapGroup("/api/movie").WithTags("Movie");
  }
}
