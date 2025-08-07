using GMS.Reconciliation.Application.Features.ReconciliationRequest.Queries.GetReconciliationAdminSummaryRequest;
using MediatR;

namespace GMS.Reconciliation.Application.Features.ReconciliationRequest.Queries.GetReconciliationRequestAdminSummary;
public class GetReconciliationAdminSummaryRequestQuery: IRequest<ReconciliationAdminSummaryDto>
{
    public int? Id { get; set; }
    public string EmployeeEmail { get; set; } = string.Empty;
    public int? RequestStatusId { get; set; }
    public int? ReportComplianceStatusId { get; set; }
    public DateTime? DateFrom { get; set; }
    public DateTime? DateTo { get; set; }
    public int PageSize { get; set; }
    public int PageNumber { get; set; }
}
