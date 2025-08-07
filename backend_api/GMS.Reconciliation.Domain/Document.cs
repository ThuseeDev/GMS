using GMS.Reconciliation.Domain.Common;

namespace GMS.Reconciliation.Domain;

public class Document : BaseEntity
{
    public ReconciliationRequest? ReconciliationRequest { get; set; }
    public int ReconciliationRequestId { get; set; }
    public string Path { get; set; } = string.Empty;
    public int DocumentTypeId { get; set; }
    public int UploadForId { get; set; }
    public DateTime DateFrom { get; set; }
    public DateTime DateTo { get; set; }
    public string ClientFileName { get; set; } = string.Empty;
    public List<DocumentExtract>? DocumentExtracts { get; set; }
}
