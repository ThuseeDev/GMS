using MediatR;

namespace GMS.Reconciliation.Application.Features.ReconciliationRequest.Commands.DeleteReconciliationRequest;
public record DeleteReconciliationRequestCommand(int Id) : IRequest<Unit>;
