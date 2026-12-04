using System.Globalization;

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
      var uptimePath = "/proc/uptime";
      var now = DateTimeOffset.Now;

      var rawCpuTemp = await File.ReadAllTextAsync(cpuTempPath, ct);
      var rawUptime = await File.ReadAllTextAsync(uptimePath, ct);

      var uptimeSec = double.Parse(
        rawUptime.Split(' ', StringSplitOptions.RemoveEmptyEntries)[0],
        CultureInfo.InvariantCulture
      );
      var uptime = TimeSpan.FromSeconds(uptimeSec);

      if (!int.TryParse(rawCpuTemp.Trim(), out var millidegrees))
      {
        return Results.Problem("Invalid CPU temperature reading.");
      }

      return Results.Ok(new
      {
        Temp = new {
          Cpu = millidegrees
        },
        Uptime = new
        {
          uptime.Days,
          uptime.Hours,
          uptime.Minutes
        },
        LocalTime = new
        {
          Timestamp = now.ToUnixTimeMilliseconds(),
          LocalTime = now
        }
      });
    });
  }
}
