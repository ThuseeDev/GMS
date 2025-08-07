namespace GMS.Reconciliation.Domain;
public class AuditLog
{
    public int Id { get; }
    public string EntityName { get; set; } = string.Empty;
    public string ActionName { get; set; } = string.Empty;
    public DateTime Timestamp { get; set; }
    public string UserId { get; set; } = string.Empty;
}
