using GMS.Reconciliation.Application.Contracts.Persistence;
using GMS.Reconciliation.Domain;
using GMS.Reconciliation.Domain.Common;
using GMS.Reconciliation.Persistence.DatabaseContext;
using Microsoft.EntityFrameworkCore;

namespace GMS.Reconciliation.Persistence.Repositories;
public class GenericRepository<T> : IGenericRepository<T> where T : BaseEntity
{
    private readonly ReconciliationDatabaseContext _databaseContext;

    protected GenericRepository(ReconciliationDatabaseContext databaseContext)
    {
        this._databaseContext = databaseContext;
    }
    public async Task CreateAsync(T entity)
    {
        await this._databaseContext.AddAsync(entity);
        await this._databaseContext.SaveChangesAsync();
    }

    public async Task CreateRangeAsync(List<T> entities)
    {  
        await this._databaseContext.AddRangeAsync(entities);
        await this._databaseContext.SaveChangesAsync();
    }   

    public async Task DeleteAsync(T entity)
    {
        _databaseContext.Remove(entity);
        await _databaseContext.SaveChangesAsync();
    }

    public async Task<List<T>> GetAllAsync()
    {
        return await _databaseContext.Set<T>()
            .OrderByDescending(e => EF.Property<DateTime>(e, "DateCreated"))
            .AsNoTracking()
            .ToListAsync();
    }

    public async Task<PagedResult<T>> GetPagedAsync(int pageSize, int pageNumber)
    {
        var query = _databaseContext.Set<T>().AsNoTracking();
        var totalRecords = await query.CountAsync();

        var data = await query
            .OrderByDescending(e => EF.Property<DateTime>(e, "DateCreated"))
            .Skip((pageNumber - 1) * pageSize)
            .Take(pageSize)
            .ToListAsync();

        PagedResult<T> result = new()   
        {
            PageNumber = pageNumber,
            PageSize = pageSize,
            Data = data,
            TotalRecords = totalRecords
        };

        return result;
    }

    public async Task<T> GetByIdAsync(int id)
    {
        return await _databaseContext.Set<T>()
            .AsNoTracking()
            .SingleOrDefaultAsync(e => e.Id == id );
    }

    public async Task UpdateAsync(T entity)
    {
        _databaseContext.Update(entity);
        await _databaseContext.SaveChangesAsync();
    }
}
