using System.Net;
using System.Security.Cryptography;
using System.Text;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Caching.Memory;
using PersonalSpace.Api.Data;
using PersonalSpace.Api.Models;

namespace PersonalSpace.Api.Services;

// Counts and stores unique visits (IP as hash)
public class VisitorCounter(AppDbContext db, IMemoryCache cache, IConfiguration config)
{
  private readonly byte[] _key = Encoding.UTF8.GetBytes(config["Visitors:HashKey"]!);

  public async Task RecordAsync(IPAddress ip, CancellationToken ct)
  {
    var hash = Convert.ToHexString(HMACSHA256.HashData(_key, Encoding.UTF8.GetBytes(ip.ToString())));

    if (cache.TryGetValue(hash, out _)) return;

    try
    {
      db.Visitors.Add(new Visitor { IpHash = hash });
      await db.SaveChangesAsync(ct);
    }
    catch (DbUpdateException)
    {
      // already counted
    }

    // cache visitors from last 6 hours
    cache.Set(hash, true, TimeSpan.FromHours(6));
  }

  public Task<int> CountAsync(CancellationToken ct)
  {
    return db.Visitors.CountAsync(ct);
  }
}
