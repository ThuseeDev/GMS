using GMS.Reconciliation.Domain;

namespace GMS.Reconciliation.Application.Contracts.Persistence;

public interface IGenericRepository<T> where T : class
{
    Task<List<T>> GetAllAsync();
    Task<PagedResult<T>> GetPagedAsync(int pageSize, int pageNumber);
    Task<T> GetByIdAsync(int id);
    Task CreateAsync(T entity);
    Task CreateRangeAsync(List<T> entities);
    Task UpdateAsync(T entity);
    Task DeleteAsync(T entity);
}
