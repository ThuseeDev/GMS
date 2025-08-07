namespace GMS.Reconciliation.Application.Features.DocumentComparison.Queries.GetDownloadByRequestId;
public class ComparisonResultDto
{
    public int ReconciliationRequestId { get; set; }
    public string KeyColumnValue { get; set; } = string.Empty;
    public string DisplayColumnValue { get; set; } = string.Empty;
    public int ConclusionId { get; set; }
    public int ActionRequiredId { get; set; }
    public string? Remarks { get; set; } = string.Empty;
}
