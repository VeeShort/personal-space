using Microsoft.EntityFrameworkCore;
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

    group.MapGet("/stats", async (VisitorCounter counter, CancellationToken ct) =>
    {
      return new {
        count = await counter.CountAsync(ct)
      };
    });
  }
}
