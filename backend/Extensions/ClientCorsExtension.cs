namespace DemoApp.Api.Extensions;

public static class ClientCorsServiceExtension
{
  public static IServiceCollection AddClientCors(
    this IServiceCollection services,
    IConfiguration configuration,
    string policyName
  )
  {
    services.AddCors(options =>
    {
      options.AddPolicy(policyName, policy =>
      {
        var clientOrigin = configuration["Client:Origin"]
            ?? throw new InvalidOperationException("Client:Origin is missing from configuration");

        policy.WithOrigins(clientOrigin)
          .AllowAnyHeader()
          .AllowAnyMethod()
          .AllowCredentials(); // required for cookie to be sent cross-origin
      });
    });

    return services;
  }
}
