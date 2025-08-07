using GMS.Reconciliation.Domain;

namespace GMS.Reconciliation.Application.Contracts.Persistence;
public interface IComparisonResultRepository : IGenericRepository<ComparisonResult> 
{
    Task<List<ComparisonResult>> GetAllByRequestIdAsync(int requestId);
    Task DeleteByRequestId(int requestId);
};
