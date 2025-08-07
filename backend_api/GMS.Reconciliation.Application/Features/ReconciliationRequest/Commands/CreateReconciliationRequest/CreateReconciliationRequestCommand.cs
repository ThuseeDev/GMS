using MediatR;

namespace GMS.Reconciliation.Application.Features.ReconciliationRequest.Commands.CreateReconciliationRequest;

public class CreateReconciliationRequestCommand : IRequest<int>
{
    public string EmployeeEmail { get; set; } = string.Empty;
    public List<DocumentDto> Documents { get; set; } = [];
}




