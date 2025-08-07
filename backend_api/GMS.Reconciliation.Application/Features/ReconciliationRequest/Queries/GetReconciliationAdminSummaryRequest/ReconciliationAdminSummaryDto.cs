using GMS.Reconciliation.Application.Features.ReconciliationRequest.Queries.GetReconciliationRequestAdminSummary;
using GMS.Reconciliation.Application.Features.ReconciliationRequest.Queries.GetReconciliationRequestPagedList;

namespace GMS.Reconciliation.Application.Features.ReconciliationRequest.Queries.GetReconciliationAdminSummaryRequest;
public class ReconciliationAdminSummaryDto
{
    public int TotalRecords { get; set; }
    public int CompletedRecords { get; set; }
    public int InProgressRecords { get; set; }
    public int FailedRecords { get; set; }
    public int ComplianceRecords { get; set; }
    public int NonComplianceRecords { get; set; }
    public int GMSExclusiveRecords { get; set; }
    public PagedResultDto<ReconciliationAdminSummaryItemDto> PagedData { get; set; } = new();
}
