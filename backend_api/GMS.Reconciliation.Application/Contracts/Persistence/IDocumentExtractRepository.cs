using GMS.Reconciliation.Domain;

namespace GMS.Reconciliation.Application.Contracts.Persistence;
public interface IDocumentExtractRepository : IGenericRepository<DocumentExtract>
{
    Task<Dictionary<string, string>> GetDocumentDataAsync(int documentId);
}
