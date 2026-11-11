using DemoApp.Api.Extensions;
using Microsoft.AspNetCore.Identity;
using PersonalSpace.Api.Endpoints;
using PersonalSpace.Api.Extensions;
using PersonalSpace.Api.Services;

var corsPolicyName = "ClientCorsPolicy";

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddClientCors(builder.Configuration, corsPolicyName);
builder.Services.AddAppDbContext(builder.Configuration);
builder.Services.AddValidation();
builder.Services.AddAuthenticationAndCookie(builder.Environment);
builder.Services.AddAuthorization();
builder.Services.AddSingleton<IPasswordHasher<string>, PasswordHasher<string>>();

var app = builder.Build();

// --- Seed the single admin on startup ---
using (var scope = app.Services.CreateScope())
{
  AdminSeeder.MakeDefault(scope, app);
}

app.UseAuthentication();
app.UseAuthorization();

app.UseCors(corsPolicyName);
app.UseHttpsRedirection();

// Endpoints
app.MapAuthEndpoints();
app.MapGuestbookEndpoints();
app.MapMovieEndpoints();

app.Run();
