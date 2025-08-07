using GMS.Reconciliation.Application.Features.ReconciliationRequest.Queries.GetReconciliationRequestList;
using MediatR;
using System.Security.Claims;

namespace GMS.Reconciliation.Application.Features.ReconciliationRequest.Queries.GetReconciliationRequestPagedList;
public class GetReconciliationRequestPagedQuery : IRequest<PagedResultDto<ReconciliationRequestDto>>
{
    public List<Claim>? Roles { get; set; }
    public string EmployeeEmail { get; set; } = string.Empty;
    public int PageNumber { get; set; }
    public int PageSize { get; set; }
}
