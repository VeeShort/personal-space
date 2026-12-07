using Microsoft.EntityFrameworkCore;
using NetVips;
using PersonalSpace.Api.Data;
using PersonalSpace.Api.Dtos;
using PersonalSpace.Api.Models;
using PersonalSpace.Api.Services;

namespace PersonalSpace.Api.Endpoints;

public static class PhotoEndpoints
{
  public static void MapPhotoEndpoints(this WebApplication app)
  {
    var group = app.MapGroup("/photos").WithTags("Photos");

    var baseUrl = (app.Configuration["BaseUrl"] ?? "").TrimEnd('/');
    int[] imgSizes = [256, 1024];
    string[] allowedFormats = ["jpeg", "png", "webp"];

    group.MapGet("/", async (
      AppDbContext db,
      CancellationToken ct
    ) =>
    {
      var photos = await db.Photos
        .AsNoTracking()
        .OrderByDescending(p => p.CreatedAt)
        .ToListAsync(ct);

      return Results.Ok(photos.Select(p => p.ToDto(baseUrl)));
    });

    group.MapPost("/", async (
      IFormFile file,
      ImageResizer imageResizer,
      FileManager fileManager,
      AppDbContext db,
      CancellationToken ct
    ) =>
    {
      if (file.Length == 0)
      {
        return Results.BadRequest("No file provided");
      }

      var tempPath = Path.Combine(Path.GetTempPath(), $"{Guid.NewGuid()}.upload");
      var photo = new Photo();
      var photosDir = app.Configuration["Photos:Dir"] ?? "/photos";

      try
      {
        // copy uploaded file to temporary one
        await using (var tempFile = File.Create(tempPath))
        {
          await file.CopyToAsync(tempFile, ct);
        }

        // check format
        var loader = Image.FindLoad(tempPath) ?? "";

        if (!allowedFormats.Any(f => loader.Contains(f, StringComparison.OrdinalIgnoreCase)))
        {
          return Results.BadRequest("File format not supported");
        }

        using var header = Image.NewFromFile(tempPath);
        if ((long)header.Width * header.Height > 50_000_000)
        {
          return Results.BadRequest("Image has resolution too big");
        }

        photo.Thumb = await imageResizer.SaveResizedAsync(tempPath, imgSizes[0], photosDir, photo.Id); // save as thumbnail
        photo.Full = await imageResizer.SaveResizedAsync(tempPath, imgSizes[^1], photosDir, photo.Id); // save as full

        db.Photos.Add(photo);
        await db.SaveChangesAsync(ct);

        return Results.Ok(photo.ToDto(baseUrl));
      }
      catch (VipsException ex)
      {
        Console.WriteLine(ex);
        // in case when libvips couldn't read file for some reason
        fileManager.DeleteFiles(photosDir, $"{photo.Id}-*.jpg");
        return Results.InternalServerError($"Error saving a file(s) in {photosDir}/. Search pattern: {photo.Id}-*.jpg");
      }
      catch
      {
        fileManager.DeleteFiles(photosDir, $"{photo.Id}-*.jpg");
        throw;
      }
      finally
      {
        File.Delete(tempPath);
      }
    })
    .RequireAuthorization()
    .DisableAntiforgery()
    .AddEndpointFilter(async (ctx, next) =>
    {
      // allow requests only with a specific header
      if (!ctx.HttpContext.Request.Headers.ContainsKey("X-Requested-With"))
      {
        return Results.BadRequest("Missing X-Requested-With header");
      }

      return await next(ctx);
    });

    group.MapDelete("/{id:guid}", async (
      Guid id,
      FileManager fileManager,
      AppDbContext db,
      CancellationToken ct
    ) =>
    {
      var photo = await db.Photos.FindAsync(id, ct);

      if (photo is null)
      {
        return Results.NotFound("No photo found");
      }

      var dir = app.Configuration["Photos:Dir"] ?? "/photos";

      fileManager.DeleteFiles(dir, $"{id}-*.jpg");

      db.Photos.Remove(photo);
      await db.SaveChangesAsync(ct);

      return Results.NoContent();
    })
    .RequireAuthorization();
  }
}
