using GMS.Reconciliation.Application.Contracts.Persistence;
using GMS.Reconciliation.Domain;
using GMS.Reconciliation.Persistence.DatabaseContext;
using Microsoft.EntityFrameworkCore;

namespace GMS.Reconciliation.Persistence.Repositories;
public class ComparisonResultRepository : GenericRepository<ComparisonResult>, IComparisonResultRepository
{
    private readonly ReconciliationDatabaseContext _context;

    public ComparisonResultRepository(ReconciliationDatabaseContext context) : base(context)
    {
        this._context = context;
    }

    public async Task<List<ComparisonResult>> GetAllByRequestIdAsync(int requestId)
    {
        var result = await this._context.ComparisonResults
            .Where(r => r.ReconciliationRequestId == requestId)
            .ToListAsync();

        return result;
    }

    public async Task DeleteByRequestId(int requestId)
    {
        var entitiesToDelete = await this._context.ComparisonResults
            .Where(r => r.ReconciliationRequestId == requestId).ToListAsync();

        this._context.ComparisonResults.RemoveRange(entitiesToDelete);
        await this._context.SaveChangesAsync();
    }
}
