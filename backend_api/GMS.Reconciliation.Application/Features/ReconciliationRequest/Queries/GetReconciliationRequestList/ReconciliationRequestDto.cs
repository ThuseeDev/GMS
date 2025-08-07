namespace GMS.Reconciliation.Application.Features.ReconciliationRequest.Queries.GetReconciliationRequestList;

public class ReconciliationRequestDto
{
    public int Id { get; set; }
    public string ReconciliationType { get; set; } = string.Empty; 
    public string EmployeeEmail { get; set; } = string.Empty;
    public DateTime DateFrom { get; set; }
    public DateTime DateTo { get; set; }
    public string Status { get; set; } = string.Empty;
    public string ReportComplianceStatus { get; set; } = string.Empty;
    public string FinalReportPath { get; set; } = string.Empty;
    public DateTime? DateCompleted { get; set; }
    public string? Remarks { get; set; } = string.Empty;
    public DateTime DateCreated { get; set; }
    public DateTime DateModified { get; set; }
}
