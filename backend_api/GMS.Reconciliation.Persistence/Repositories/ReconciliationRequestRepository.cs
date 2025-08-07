using GMS.Reconciliation.Application.Contracts.Persistence;
using GMS.Reconciliation.Domain;
using GMS.Reconciliation.Persistence.DatabaseContext;
using Microsoft.EntityFrameworkCore;

namespace GMS.Reconciliation.Persistence.Repositories;
public class ReconciliationRequestRepository : GenericRepository<ReconciliationRequest>, IReconciliationRequestRepository
{
    private readonly ReconciliationDatabaseContext _databaseContext;

    public ReconciliationRequestRepository(ReconciliationDatabaseContext databaseContext) : base(databaseContext)
    {
        this._databaseContext = databaseContext;
    }

    public async Task<List<ReconciliationRequest>> GetByEmployeeEmailAsync(string employeeEmail)
    {
        return await this._databaseContext.ReconciliationRequests
            .Where(r => r.EmployeeEmail == employeeEmail)
            .OrderByDescending(e => EF.Property<DateTime>(e, "DateCreated"))
            .AsNoTracking()
            .ToListAsync();
    }

    public async Task<PagedResult<ReconciliationRequest>> GetPagedByEmployeeEmailAsync(string employeeEmail, int pageSize, int pageNumber)
    {
        var query = _databaseContext.ReconciliationRequests
            .Where(r => r.EmployeeEmail == employeeEmail)
            .AsNoTracking();
        var totalRecords = await query.CountAsync();

        var data = await query
            .OrderByDescending(e => EF.Property<DateTime>(e, "DateCreated"))
            .Skip((pageNumber - 1) * pageSize)
            .Take(pageSize)
            .ToListAsync();

        PagedResult<ReconciliationRequest> result = new()
        {
            PageNumber = pageNumber,
            PageSize = pageSize,
            Data = data,
            TotalRecords = totalRecords
        };

        return result;
    }
}
