using GMS.Reconciliation.Application.Contracts.Persistence;
using GMS.Reconciliation.Domain;
using GMS.Reconciliation.Persistence.DatabaseContext;
using Microsoft.EntityFrameworkCore;

namespace GMS.Reconciliation.Persistence.Repositories;
public class DocumentUploadRepository : GenericRepository<Document>, IDocumentUploadRepository
{
    private readonly ReconciliationDatabaseContext _databaseContext;

    public DocumentUploadRepository(ReconciliationDatabaseContext databaseContext) : base(databaseContext)
    {
        this._databaseContext = databaseContext;
    }

    public async Task DeleteAllAsync(int requestId)
    {
        var documents = await this._databaseContext.Documents
            .Where(d => d.ReconciliationRequestId == requestId).ToListAsync();
        
        this._databaseContext.RemoveRange(documents);
        await this._databaseContext.SaveChangesAsync();
    }

    public async Task<List<Document>> GetAllByReconciliationRequestIdAsync(int requestId)
    {
        var documents = await this._databaseContext.Documents
            .Where(d => d.ReconciliationRequestId == requestId).ToListAsync();

        return documents;
    }
}
