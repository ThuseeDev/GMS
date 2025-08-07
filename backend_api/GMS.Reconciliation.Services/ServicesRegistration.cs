using GMS.Reconciliation.Application.Contracts.Services;
using GMS.Reconciliation.Application.Models;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Options;

namespace GMS.Reconciliation.Services;
public static class ServicesRegistration
{
    public static IServiceCollection AddServices(this IServiceCollection services, IConfiguration configuration)
    {
        services.Configure<DocumentServiceSettings>(configuration.GetSection("DocumentServiceSettings"));
        services.AddSingleton<IFileService, FileService>(provider =>
        {
            var settings = provider.GetRequiredService<IOptions<DocumentServiceSettings>>().Value;
            return new FileService(settings.Url, settings.ContainerName);
        });
        services.Configure<ServicebusSettings>(configuration.GetSection("ServicebusSettings"));
        services.AddSingleton<IMessageService, ServiceBusMessagePublishService>(provider =>
        {
            var servicebzSettings = provider.GetRequiredService<IOptions<ServicebusSettings>>().Value;
            return new ServiceBusMessagePublishService(servicebzSettings.ConnectionString, servicebzSettings.QueueOrTopicName);
        });

        services.AddScoped<IAuditService, AuditService>();
        services.AddScoped<ILogService, ErrorLogService>();
        services.AddScoped<IReportService, ReportService>();

        return services;
    }
}
