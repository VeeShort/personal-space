using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using PersonalSpace.Api.Data;
using PersonalSpace.Api.Models;

namespace PersonalSpace.Api.Services;

public static class AdminSeeder
{
  public async static void MakeDefault(IServiceScope scope, WebApplication app)
  {
    var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();
    var hasher = scope.ServiceProvider.GetRequiredService<IPasswordHasher<string>>();

    if (!await db.AdminUsers.AnyAsync())
    {
      var username = app.Configuration["Admin:Username"];
      var password = app.Configuration["Admin:Password"];

      if (string.IsNullOrWhiteSpace(username) || string.IsNullOrWhiteSpace(password))
      {
        throw new InvalidOperationException("Admin:Username / Admin:Password not configured.");
      }

      var admin = new AdminUser
      {
        Username = username,
        PasswordHash = hasher.HashPassword(username, password)
      };

      db.AdminUsers.Add(admin);
      await db.SaveChangesAsync();
    }
  }
}
