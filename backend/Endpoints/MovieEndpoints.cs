using Microsoft.EntityFrameworkCore;
using PersonalSpace.Api.Data;
using PersonalSpace.Api.Models;
using PersonalSpace.Api.Models.Request;

namespace PersonalSpace.Api.Endpoints;

public static class MovieEndpoints
{
  public static void MapMovieEndpoints(this WebApplication app)
  {
    var group = app.MapGroup("/movies").WithTags("Movies");

    group.MapPost("/review", (
      CreateMovieReviewRequest request,
      AppDbContext db
    ) =>
    {
      var review = new MovieReview
      {
        Title = request.Title,
        Year = request.YearReleased,
        Rating = request.Rating,
        Text = request.Text,
        CreatedAt = request.CreatedAt,
      };

      db.MoviesReviews.Add(review);
      db.SaveChanges();

      return Results.Ok();
    });

    group.MapGet("/reviews", async (
      [AsParameters] GetMoviewsReviewsRequest request,
      AppDbContext db,
      CancellationToken cancellationToken
    ) =>
    {
      var pageSize = request.PageSize ?? 25;
      var page = request.Page ?? 1;

      if (page < 1 || pageSize < 1 || pageSize > 100)
      {
        return Results.BadRequest(
          "Page must be at least 1, and PageSize must be between 1 and 100."
        );
      }

      var reviews = await db.MoviesReviews
        .AsNoTracking()
        .OrderBy(r => r.CreatedAt)
        .Skip((page - 1) * pageSize)
        .Take(pageSize)
        .ToListAsync(cancellationToken);

      return Results.Ok(reviews);
    });

    group.MapDelete("/review/{id:guid}", async (
      Guid id,
      AppDbContext db
    ) =>
    {
      var review = await db.MoviesReviews.FindAsync(id);

      if (review is null)
      {
        return Results.NotFound();
      }

      db.MoviesReviews.Remove(review);
      await db.SaveChangesAsync();

      return Results.NoContent();
    })
    .RequireAuthorization();
  }
}
