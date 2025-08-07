namespace GMS.Reconciliation.Domain;
public class ErrorLog
{
    public int Id { get; set; }
    public string EntityName { get; set; } = string.Empty;
    public string ActionName { get; set; } = string.Empty;
    public int StatusCode { get; set; }
    public string Message { get; set; } = string.Empty;
    public DateTime Timestamp { get; set; }
}
