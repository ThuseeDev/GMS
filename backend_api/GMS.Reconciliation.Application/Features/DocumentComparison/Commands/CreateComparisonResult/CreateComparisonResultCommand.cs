using MediatR;

namespace GMS.Reconciliation.Application.Features.DocumentComparison.Commands.CreateComparisonResult;
public class CreateComparisonResultCommand : IRequest<Unit>
{
    required public int ReconciliationRequestId { get; set; }
}
