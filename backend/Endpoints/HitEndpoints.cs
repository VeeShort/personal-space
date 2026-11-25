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
        var dateToday = DateOnly.FromDateTime(DateTime.UtcNow);
        var todaysHit = await db.Hits.FirstOrDefaultAsync(h => h.Date == dateToday, ct);

        if (todaysHit == null)
        {
          await db.Hits.AddAsync(new Hit
            {
              Date = dateToday,
              Count = 1
            },
            ct
          );
        } else
        {
          todaysHit.Count++;
        }

        await db.SaveChangesAsync(ct);
      }

      return Results.NoContent();
    });

    group.MapGet("/", async (CancellationToken ct, AppDbContext db) =>
    {
      var sevenDaysAgo = DateOnly.FromDateTime(DateTime.UtcNow.AddDays(-7));

      return new {
        count = await db.Hits.SumAsync(h => h.Count, ct),
        lastWeek = await db.Hits
          .Where(h => h.Date >= sevenDaysAgo)
          .ToListAsync(ct)
      };
    });
  }
}
