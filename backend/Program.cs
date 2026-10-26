using DemoApp.Api.Extensions;
using PersonalSpace.Api.Endpoints;
using PersonalSpace.Api.Extensions;

var builder = WebApplication.CreateBuilder(args);

var corsPolicyName = "ClientCorsPolicy";
builder.Services.AddClientCors(builder.Configuration, corsPolicyName);
builder.Services.AddAppDbContext(builder.Configuration);

var app = builder.Build();

app.UseCors(corsPolicyName);
app.UseHttpsRedirection();

// Endpoints
app.MapMovieEndpoints();

app.Run();
