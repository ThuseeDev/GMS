using GMS.Reconciliation.Application.Features.ReconciliationRequest.Commands.CreateReconciliationRequest;
using MediatR;

namespace GMS.Reconciliation.Application.Features.Document.Queries.GetDocument;
public record GetDocumentQuery(int Id) : IRequest<DocumentDto>;
