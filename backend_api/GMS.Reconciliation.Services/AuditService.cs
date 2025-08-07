using GMS.Reconciliation.Application.Contracts.Services;
using GMS.Reconciliation.Domain;
using GMS.Reconciliation.Persistence.DatabaseContext;

namespace GMS.Reconciliation.Services;
public class AuditService : IAuditService
{
    private readonly AuditDatabaseContext _context;

    public AuditService(AuditDatabaseContext context)
    {
        this._context = context;
    }
    public async Task SaveAuditLogAsync(AuditLog auditLog)
    {
        this._context.AuditLogs.Add(auditLog);
        await this._context.SaveChangesAsync();
    }
}
