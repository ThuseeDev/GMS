using Microsoft.AspNetCore.Http;

namespace GMS.Reconciliation.Application.Features.ReconciliationRequest.Commands.CreateReconciliationRequest;
public class DocumentDto
{
    public IFormFile File { get; set; }
    public string DocumentType { get; set; } = string.Empty;
    public string UploadFor { get; set; } = string.Empty;
    public DateTime DateFrom { get; set; }
    public DateTime DateTo { get; set; }
}
