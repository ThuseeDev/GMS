using GMS.Reconciliation.Domain;
using GMS.Reconciliation.Domain.ViewModels;

namespace GMS.Reconciliation.Application.Contracts.Persistence;
public interface IReadRepository
{
    Task<ReconciliationAdminSummary> GetReconciliationRequestAdminSummary(
        int? requestId,
        string employeeEmail,
        int? requestStatusId,
        int? reportComplianceStatusId,
        DateTime? dateFrom,
        DateTime? dateTo,
        int pageSize,
        int pageNumber);
}
