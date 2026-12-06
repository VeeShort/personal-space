using Microsoft.EntityFrameworkCore;
using PersonalSpace.Api.Data;
using PersonalSpace.Api.Models;
using PersonalSpace.Api.Models.Request;

namespace PersonalSpace.Api.Endpoints;

public static class GuestbookEndpoints
{
  public static void MapGuestbookEndpoints(this WebApplication app)
  {
    var group = app.MapGroup("/guestbook").WithTags("Guestbook");

    group.MapPost("/message", async (
      CreateGuestbookMessageRequest request,
      AppDbContext db
    ) =>
    {
      var message = new GuestbookMessage
      {
        Username = string.IsNullOrWhiteSpace(request.Username) ? "Anonymous" : request.Username,
        Message = request.Message,
        Website = string.IsNullOrWhiteSpace(request.Username) ? "" : request.Website,
        CreatedAt = DateTime.UtcNow,
      };

      db.GuestbookMessages.Add(message);
      await db.SaveChangesAsync();

      return Results.Created($"/guestbook/message/{message.Id}", message);
    });

    group.MapGet("/messages", async (
      [AsParameters] GetGuestbookMessagesRequest request,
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

      var messages = await db.GuestbookMessages
        .AsNoTracking()
        .OrderByDescending(r => r.CreatedAt)
        .Skip((page - 1) * pageSize)
        .Take(pageSize)
        .ToListAsync(cancellationToken);

      return Results.Ok(messages);
    });

    group.MapDelete("/message/{id:guid}", async (
      Guid id,
      AppDbContext db
    ) =>
    {
      var review = await db.GuestbookMessages.FindAsync(id);

      if (review is null)
      {
        return Results.NotFound();
      }

      db.GuestbookMessages.Remove(review);
      await db.SaveChangesAsync();

      return Results.NoContent();
    })
    .RequireAuthorization();
  }
}
