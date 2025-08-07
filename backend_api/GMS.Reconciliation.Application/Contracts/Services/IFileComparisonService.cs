using GMS.Reconciliation.Domain;

namespace GMS.Reconciliation.Application.Contracts.Services;
public interface IFileComparisonService
{
    Task<List<ComparisonResult>> Compare(int documentId1, int documentId2);
}
