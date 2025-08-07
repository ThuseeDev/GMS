using GMS.Reconciliation.Application.Contracts.Persistence;
using GMS.Reconciliation.Domain;
using GMS.Reconciliation.Persistence.DatabaseContext;
using Microsoft.EntityFrameworkCore;

namespace GMS.Reconciliation.Persistence.Repositories;
public class DocumentExtractRepository : GenericRepository<DocumentExtract>, IDocumentExtractRepository
{
    private readonly ReconciliationDatabaseContext _databaseContext;

    public DocumentExtractRepository(ReconciliationDatabaseContext databaseContext) : base(databaseContext)
    {
        this._databaseContext = databaseContext;
    }

    public async Task<Dictionary<string, string>> GetDocumentDataAsync(int documentId)
    {
        var fieldExtracts = await this._databaseContext.DocumentExtracts
            .Where(e => e.DocumentId == documentId)
            .GroupBy(e => e.KeyColumnValue)
            .ToDictionaryAsync(e => e.Key, e => e.First().DisplayColumnValue);

        return fieldExtracts;
    }
}
