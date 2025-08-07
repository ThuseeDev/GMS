using System.Reflection;
using Microsoft.Extensions.DependencyInjection;

namespace GMS.Reconciliation.Application
{
    public static class ApplicationServicesRegistration
    {
        public static IServiceCollection AddApplicationServices(this IServiceCollection services)
        {
            services.AddMediatR(configuration => 
                configuration.RegisterServicesFromAssembly(Assembly.GetExecutingAssembly())
            );

            services.AddAutoMapper(Assembly.GetExecutingAssembly());

            return services;
        }
    }
}
