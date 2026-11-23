using Microsoft.EntityFrameworkCore;
using PersonalSpace.Api.Data;
using PersonalSpace.Api.Services;

namespace PersonalSpace.Api.Endpoints;

public static class VisitEndpoints
{
  public static void MapVisitEndpoints(this WebApplication app)
  {
    var group = app.MapGroup("/visit").WithTags("Visit");

    group.MapPost("/", async (HttpContext ctx, VisitorCounter counter, CancellationToken ct) => {
      if (ctx.Connection.RemoteIpAddress is { } ip)
      {
        await counter.RecordAsync(ip, ct);
      }

      return Results.NoContent();
    });

    group.MapGet("/stats", async (VisitorCounter counter, CancellationToken ct, AppDbContext db) =>
    {
      var sevenDaysAgo = DateTime.UtcNow.AddDays(-7);

      return new {
        count = await counter.CountAsync(ct),
        lastWeek = await db.Visitors
          .Where(v => v.FirstSeenUtc >= sevenDaysAgo)
          .Select(v => v.FirstSeenUtc)
          .ToListAsync()
      };
    });
  }
}
