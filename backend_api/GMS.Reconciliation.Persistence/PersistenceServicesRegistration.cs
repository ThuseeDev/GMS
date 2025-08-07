using GMS.Reconciliation.Application.Contracts.Persistence;
using GMS.Reconciliation.Persistence.DatabaseContext;
using GMS.Reconciliation.Persistence.Repositories;
using GMS.Reconciliation.Services;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;

namespace GMS.Reconciliation.Persistence;
public static class PersistenceServicesRegistration
{
    public static IServiceCollection AddPersistenceServices(this IServiceCollection services, IConfiguration configuration)
    {
        services.AddDbContext<ReconciliationDatabaseContext>((provider, options) =>
        {
            options.UseSqlServer(configuration.GetConnectionString("ReconciliationConnection"),
                options => options.EnableRetryOnFailure(maxRetryCount:5, TimeSpan.FromSeconds(10), errorNumbersToAdd: null));
        });

        EncryptionHelper.Initialize(
            configuration.GetValue<string>("Encryption:Key") ?? string.Empty, 
            configuration.GetValue<string>("Encryption:IV") ?? string.Empty);

        services.AddScoped(typeof(IGenericRepository<>), typeof(GenericRepository<>));
        services.AddScoped<IReconciliationRequestRepository, ReconciliationRequestRepository>();
        services.AddScoped<IDocumentUploadRepository, DocumentUploadRepository>();
        services.AddScoped<IDocumentExtractRepository, DocumentExtractRepository>();
        services.AddScoped<IComparisonResultRepository, ComparisonResultRepository>();
        services.AddScoped<IReadRepository, ReadRepository>();
        
        return services;
    }
}
