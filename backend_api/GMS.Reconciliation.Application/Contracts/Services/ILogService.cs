using GMS.Reconciliation.Domain;

namespace GMS.Reconciliation.Application.Contracts.Services;
public interface ILogService
{
    Task LogAsync(ErrorLog log);
}
