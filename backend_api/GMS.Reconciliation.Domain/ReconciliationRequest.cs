using GMS.Reconciliation.Domain.Common;

namespace GMS.Reconciliation.Domain;

public class ReconciliationRequest : BaseEntity
{
    public int ReconciliationTypeId { get; set; }
    public string EmployeeEmail { get; set; } = string.Empty;
    public DateTime? DateFrom { get; set; }
    public DateTime? DateTo { get; set; }
    public int StatusId { get; set; }
    public string? FinalReportPath { get; set; }
    public int? ReportComplianceStatusId { get; set; }
    public DateTime? DateCompleted { get; set; }
    public string? Remarks { get; set; }
    public List<Document>? Documents { get; set; }
    public List<ComparisonResult>? ComparisonResult { get; set; }
}
