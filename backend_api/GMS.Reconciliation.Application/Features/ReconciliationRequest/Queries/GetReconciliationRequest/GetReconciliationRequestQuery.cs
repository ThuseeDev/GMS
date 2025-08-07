using GMS.Reconciliation.Application.Features.ReconciliationRequest.Queries.GetReconciliationRequestList;
using MediatR;
using System.Security.Claims;

namespace GMS.Reconciliation.Application.Features.ReconciliationRequest.Queries.GetReconciliationRequest;
public class GetReconciliationRequestQuery : IRequest<ReconciliationRequestDto>
{
    public List<Claim>? Roles { get; set; }
    public string EmployeeEmail { get; set; } = string.Empty;
    public int Id { get; set; }
}
