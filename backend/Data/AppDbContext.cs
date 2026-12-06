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
  public DbSet<Photo> Photos { get; set; }

  protected override void OnModelCreating(ModelBuilder modelBuilder)
  {
    base.OnModelCreating(modelBuilder);

    modelBuilder.Entity<Photo>(e =>
    {
      e.ComplexProperty(p => p.Thumb);
      e.ComplexProperty(p => p.Full);
      e.Property(p => p.CreatedAt).HasConversion(
        v => v,
        v => DateTime.SpecifyKind(v, DateTimeKind.Utc)
      );
    });
  }
}
