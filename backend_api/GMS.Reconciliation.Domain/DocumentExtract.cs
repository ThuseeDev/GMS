using GMS.Reconciliation.Domain.Common;

namespace GMS.Reconciliation.Domain;
public class DocumentExtract : BaseEntity
{
    public Document? Document { get; set; }
    public int DocumentId { get; set; }
    public string KeyColumnValue { get; set; } = string.Empty;
    public string DisplayColumnValue { get; set; } = string.Empty;
}
