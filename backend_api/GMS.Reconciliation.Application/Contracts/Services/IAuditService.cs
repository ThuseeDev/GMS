using GMS.Reconciliation.Domain;

namespace GMS.Reconciliation.Application.Contracts.Services;
public interface IAuditService
{
    Task SaveAuditLogAsync(AuditLog auditLog);
}
