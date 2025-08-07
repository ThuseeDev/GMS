using GMS.Reconciliation.Application.Features.ReconciliationRequest.Commands.CreateReconciliationRequest;
using MediatR;

namespace GMS.Reconciliation.Application.Features.DocumentUpload.Queries.GetDocumentsByReconciliationRequestId;
public record GetDocumentsByRequestIdQuery(int RequestId) : IRequest<List<DocumentDto>>;
