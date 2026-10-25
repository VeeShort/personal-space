using PersonalSpace.Api.Models;

namespace PersonalSpace.Api.Endpoints;

public static class MovieEndpoints
{
  public static void MapMovieEndpoints(this WebApplication app)
  {
    var group = app.MapGroup("/api/movies").WithTags("Movies");

    group.MapGet("/reviews", () =>
    {
      MovieReview[] movies = [
        new MovieReview
        {
          Title = "Chocolat",
          Year = 2000,
          Rating = 8,
          Text = "Interesting movie, unexpectedly good. I liked the story, cinematography and individual performances. The more you getting older, the more you like this kind of movies",
          CreatedAt = new DateTime(2026, 10, 24),
        },
        new MovieReview
        {
          Title = "Dark City",
          Year = 1998,
          Rating = 8,
          Text = "One of the best steam punk movies of all time. And one of my favorites. It has this unique atmosphere. Also did you know that the rooftop decorations from this movie were later used in the Matrix?",
          CreatedAt = new DateTime(2026, 10, 22),
        }
      ];

      return Results.Ok(movies);
    });
  }
}
