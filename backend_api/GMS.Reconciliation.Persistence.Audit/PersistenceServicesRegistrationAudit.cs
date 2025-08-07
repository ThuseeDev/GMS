using GMS.Reconciliation.Persistence.DatabaseContext;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;

namespace GMS.Reconciliation.Persistence;
public static class PersistenceServicesRegistrationAudit
{
    public static IServiceCollection AddPeristenceAuditServices(this IServiceCollection services, IConfiguration configuration)
    {
        services.AddDbContext<AuditDatabaseContext>(options => 
        {
            options.UseSqlServer(configuration.GetConnectionString("ReconciliationConnection"),
                options => options.EnableRetryOnFailure(maxRetryCount:5, TimeSpan.FromSeconds(10), errorNumbersToAdd: null));
        });
        
        return services;
    }
}
