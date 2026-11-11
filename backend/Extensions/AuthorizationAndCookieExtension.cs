using Microsoft.AspNetCore.Authentication.Cookies;

namespace PersonalSpace.Api.Extensions;

public static class AuthenticationAndCookieExtension
{
  public static IServiceCollection AddAuthenticationAndCookie(
    this IServiceCollection services,
    IWebHostEnvironment env
  )
  {
    services
      .AddAuthentication(CookieAuthenticationDefaults.AuthenticationScheme)
      .AddCookie(options =>
      {
        options.Cookie.Name = "cms_auth";
        options.Cookie.HttpOnly = true;
        options.Cookie.SecurePolicy = CookieSecurePolicy.Always;
        options.Cookie.SameSite = env.IsDevelopment() ? SameSiteMode.None : SameSiteMode.Strict;
        options.ExpireTimeSpan = TimeSpan.FromHours(1);
        options.SlidingExpiration = true;

        options.Events.OnRedirectToLogin = ctx =>
        {
          ctx.Response.StatusCode = StatusCodes.Status401Unauthorized;

          return Task.CompletedTask;
        };

        options.Events.OnRedirectToAccessDenied = ctx =>
        {
          ctx.Response.StatusCode = StatusCodes.Status403Forbidden;

          return Task.CompletedTask;
        };
      });

    return services;
  }
}
