using GMS.Reconciliation.Domain;

namespace GMS.Reconciliation.Application.Contracts.Persistence;

public interface IDocumentUploadRepository : IGenericRepository<Document>
{
    Task DeleteAllAsync(int requestId);
    Task<List<Document>> GetAllByReconciliationRequestIdAsync(int requestId);
}
