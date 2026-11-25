using Microsoft.EntityFrameworkCore;
using PersonalSpace.Api.Models;

namespace PersonalSpace.Api.Data;

public class AppDbContext(DbContextOptions<AppDbContext> options) : DbContext(options)
{
  public DbSet<MovieReview> MoviesReviews { get; set; }
  public DbSet<GuestbookMessage> GuestbookMessages { get; set; }
  public DbSet<AdminUser> AdminUsers { get; set; }
  public DbSet<Visitor> Visitors { get; set; }
  public DbSet<Hit> Hits { get; set; }
}
