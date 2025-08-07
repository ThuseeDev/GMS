using MediatR;
using System.Security.Claims;

namespace GMS.Reconciliation.Application.Features.ReconciliationRequest.Queries.GetReconciliationRequestList;

public class GetReconciliationRequestListQuery : IRequest<List<ReconciliationRequestDto>>
{
    public List<Claim>? Roles { get; set; }
    public string EmployeeEmail { get; set; } = string.Empty;
}
