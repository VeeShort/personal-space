using Microsoft.EntityFrameworkCore;
using PersonalSpace.Api.Data;
using PersonalSpace.Api.Models;

namespace PersonalSpace.Api.Endpoints;

public static class HitEndpoints
{
  public static void MapHitEndpoints(this WebApplication app)
  {
    var group = app.MapGroup("/hit").WithTags("Hit");

    group.MapPost("/", async (HttpContext ctx, CancellationToken ct, AppDbContext db) => {
      if (ctx.Connection.RemoteIpAddress is { } ip)
      {
        await db.Hits.AddAsync(new Hit
        {
          SeenAtUtc = DateTime.UtcNow
        });
        await db.SaveChangesAsync();
      }

      return Results.NoContent();
    });

    group.MapGet("/", async (CancellationToken ct, AppDbContext db) =>
    {
      var sevenDaysAgo = DateTime.UtcNow.AddDays(-7);

      return new {
        count = await db.Hits.CountAsync(ct),
        lastWeek = await db.Hits
          .Where(v => v.SeenAtUtc >= sevenDaysAgo)
          .Select(v => v.SeenAtUtc)
          .ToListAsync()
      };
    });
  }
}
