namespace PersonalSpace.Api.Extensions;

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
        var clientOrigins = configuration
          .GetSection("Client:Origins")
          .Get<string[]>() ?? [];

        policy
          .WithOrigins(clientOrigins)
          .AllowAnyHeader()
          .AllowAnyMethod()
          .AllowCredentials(); // required for cookie to be sent cross-origin
      });
    });

    return services;
  }
}
