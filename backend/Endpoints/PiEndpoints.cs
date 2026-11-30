namespace PersonalSpace.Api.Endpoints;

public static class PiEndpoints
{
  public static void MapPiEndpoints(this WebApplication app)
  {
    var group = app.MapGroup("/pi").WithTags("Pi");

    group.MapGet("/health", () =>
    {
      return Results.Ok(new { status = "online" });
    });

    group.MapGet("/metrics", async (CancellationToken ct) =>
    {
      var cpuTempPath = "/sys/class/thermal/thermal_zone0/temp";
      var rawCpuTemp = await File.ReadAllTextAsync(cpuTempPath, ct);

      if (!int.TryParse(rawCpuTemp.Trim(), out var millidegrees))
      {
        return Results.Problem("Invalid CPU temperature reading.");
      }

      return Results.Ok(new
      {
        temp = new {
          cpu = millidegrees
        }
      });
    });
  }
}
