using GMS.Reconciliation.Domain;

namespace GMS.Reconciliation.Application.Contracts.Services;
public interface IReportService
{
    MemoryStream GenerateReport(
        ReconciliationRequest reconciliationRequest,
        List<ComparisonResult> resultList);
}
