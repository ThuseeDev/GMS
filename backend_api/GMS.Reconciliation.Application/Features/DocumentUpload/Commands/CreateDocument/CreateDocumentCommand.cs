using MediatR;
using Microsoft.AspNetCore.Http;

namespace GMS.Reconciliation.Application.Features.DocumentUpload.Commands.CreateDocument;

public class CreateDocumentCommand : IRequest<int>
{
    public int ReconciliationRequestId { get; set; }
    required public IFormFile File { get; set; }
    public string DocumentType { get; set; } = string.Empty;
    public string UploadFor { get; set; } = string.Empty;
    public DateTime DateFrom { get; set; }
    public DateTime DateTo { get; set; }
}
