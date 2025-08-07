namespace GMS.Reconciliation.Application.Features.ReconciliationRequest.Queries.GetReconciliationRequestAdminSummary;
public class ReconciliationAdminSummaryItemDto
{
    public int Id { get; set; }
    public string EmployeeEmail { get; set; } = string.Empty;
    public DateTime? DateFrom { get; set; }
    public DateTime? DateTo { get; set; }
    public DateTime? DateCreated { get; set; }
    public DateTime? DateCompleted { get; set; }
    public string? Remarks { get; set; } = string.Empty;
    public string RequestStatus { get; set; } = string.Empty;
    public string ReportComplianceStatus { get; set; } = string.Empty;
}
