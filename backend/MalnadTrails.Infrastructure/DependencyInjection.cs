using MalnadTrails.Application.Enquiries;
using MalnadTrails.Infrastructure.Enquiries;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;

namespace MalnadTrails.Infrastructure;

public static class DependencyInjection
{
    public static IServiceCollection AddInfrastructure(
        this IServiceCollection services, IConfiguration configuration)
    {
        services.AddDbContext<MalnadTrailsDbContext>(options =>
            options.UseNpgsql(configuration.GetConnectionString("DefaultConnection") ?? ""));
        services.AddScoped<IEnquiryStore, EnquiryStore>();
        return services;
    }
}
