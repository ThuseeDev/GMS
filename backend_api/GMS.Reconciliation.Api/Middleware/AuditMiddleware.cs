using GMS.Reconciliation.Application.Contracts.Services;
using GMS.Reconciliation.Domain;

namespace GMS.Reconciliation.Api.Middleware;

public class AuditMiddleware
{
    private readonly RequestDelegate _next;

    public AuditMiddleware(RequestDelegate next)
    {
        this._next = next;
    }

    public async Task InvokeAsync(HttpContext context, IServiceProvider provider)
    {
        var request = context.Request;
        await _next(context);

        using var scope = provider.CreateScope();
        var auditService = scope.ServiceProvider.GetRequiredService<IAuditService>();

        var auditLog = new AuditLog
        {
            EntityName = request.Path,
            ActionName = request.Method,
            Timestamp = DateTime.Now,
            UserId = context.User.Identity!.Name ?? "Anonymous"
        };

        await auditService.SaveAuditLogAsync(auditLog);
    }
}
