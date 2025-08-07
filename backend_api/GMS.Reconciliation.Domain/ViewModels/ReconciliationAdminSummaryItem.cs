namespace GMS.Reconciliation.Domain.ViewModels;
public class ReconciliationAdminSummaryItem
{
    public int Id { get; set; }
    public string EmployeeEmail { get; set; } = string.Empty;
    public DateTime? DateFrom { get; set; }
    public DateTime? DateTo { get; set; }
    public DateTime? DateCreated { get; set; }
    public DateTime? DateCompleted { get; set; }
    public int StatusId { get; set; }
    public int? ComplianceStatusId { get; set; }
    public string? Remarks { get; set; }
}
