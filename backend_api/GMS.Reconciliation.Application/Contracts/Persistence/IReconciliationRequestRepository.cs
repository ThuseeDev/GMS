using GMS.Reconciliation.Domain;

namespace GMS.Reconciliation.Application.Contracts.Persistence;

public interface IReconciliationRequestRepository : IGenericRepository<ReconciliationRequest> 
{
    Task<List<ReconciliationRequest>> GetByEmployeeEmailAsync(string employeeEmail);
    Task<PagedResult<ReconciliationRequest>> GetPagedByEmployeeEmailAsync(string employeeEmail, int pageSize, int pageNumber);
}
