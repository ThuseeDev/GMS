namespace GMS.Reconciliation.Domain.ViewModels;
public class ReconciliationAdminSummary
{
    public int TotalRecords { get; set; }
    public int CompletedRecords { get; set; }
    public int InProgressRecords { get; set; }
    public int FailedRecords { get; set; }
    public int ComplianceRecords { get; set; }
    public int NonComplianceRecords { get; set; }
    public int GMSExclusiveRecords { get; set; }
    public PagedResult<ReconciliationAdminSummaryItem> PagedData { get; set; } = new();
}
