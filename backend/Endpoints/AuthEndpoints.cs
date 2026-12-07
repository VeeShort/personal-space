using System.Security.Claims;
using Microsoft.AspNetCore.Authentication;
using Microsoft.AspNetCore.Authentication.Cookies;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using PersonalSpace.Api.Data;
using PersonalSpace.Api.Models.Request;

namespace PersonalSpace.Api.Endpoints;

public static class AuthEndpoints
{
  public static void MapAuthEndpoints(this WebApplication app)
  {
    var group = app.MapGroup("/auth").WithTags("Auth");
    var hasher = new PasswordHasher<string>();

    group.MapPost("/login", async (
      LoginRequest request,
      AppDbContext db,
      HttpContext context
    ) =>
    {
      var user = await db.AdminUsers.SingleOrDefaultAsync(u => u.Username == request.Username);
      var hash = user?.PasswordHash ?? "";
      var result = hasher.VerifyHashedPassword(request.Username, hash, request.Password);

      if (user is null || result == PasswordVerificationResult.Failed)
      {
        return Results.Unauthorized();
      }

      if (result == PasswordVerificationResult.SuccessRehashNeeded)
      {
        user.PasswordHash = hasher.HashPassword(user.Username, request.Password);
        await db.SaveChangesAsync();
      }

      var identity = new ClaimsIdentity(
        [
          new Claim(ClaimTypes.NameIdentifier, user.Id.ToString()),
          new Claim(ClaimTypes.Name, user.Username),
        ],
        CookieAuthenticationDefaults.AuthenticationScheme);

      await context.SignInAsync(new ClaimsPrincipal(identity));

      return Results.NoContent();

    }).RequireRateLimiting("login");

    group.MapPost("/logout", async (HttpContext httpContext) =>
    {
      await httpContext.SignOutAsync();

      return Results.NoContent();
    });

    group.MapGet("/me", (ClaimsPrincipal user) =>
    {
      return Results.Ok(new {
        id = user.FindFirstValue(ClaimTypes.NameIdentifier),
        username = user.Identity?.Name
      });
    })
    .RequireAuthorization();
  }
}
