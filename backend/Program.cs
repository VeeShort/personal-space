using DemoApp.Api.Extensions;
using PersonalSpace.Api.Endpoints;
using PersonalSpace.Api.Extensions;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddOpenApi();

var corsPolicyName = "ClientCorsPolicy";
builder.Services.AddClientCors(builder.Configuration, corsPolicyName);
builder.Services.AddAppDbContext(builder.Configuration);

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
  app.MapOpenApi();
}

app.UseCors(corsPolicyName);
app.UseHttpsRedirection();

// Endpoints
app.MapMovieEndpoints();

app.Run();
