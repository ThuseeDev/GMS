namespace GMS.Reconciliation.Application.Models;

public class GMSServiceBusMessage
{
    public int ReconciliationRequestId { get; set; }
    required public List<UplodedDocument> UploadedDocuments { get; set; }
}
