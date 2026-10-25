using Microsoft.EntityFrameworkCore;
using PersonalSpace.Api.Data;

namespace PersonalSpace.Api.Extensions;

public static class MoviesReviewsDbContextExtension
{
  public static IServiceCollection AddAppDbContext(
    this IServiceCollection services,
    IConfiguration configuration
  )
  {
    services.AddDbContext<AppDbContext>(options =>
      options.UseSqlite(
          configuration.GetConnectionString("DefaultConnection")
      )
    );

    return services;
  }
}
