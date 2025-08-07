using GMS.Reconciliation.Application.Features.DocumentComparison.Queries.GetDownloadByRequestId;
using MediatR;

namespace GMS.Reconciliation.Application.Features.DocumentComparison.Queries.GetComparisonResultList;
public record GetComparisonResultListQuery(int ReconciliationRequestId, string employeeEmail, bool isAdmin) : IRequest<List<ComparisonResultDto>>;
