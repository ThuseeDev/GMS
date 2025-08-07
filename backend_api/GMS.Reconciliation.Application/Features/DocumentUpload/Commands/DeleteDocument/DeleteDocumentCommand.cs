using MediatR;

namespace GMS.Reconciliation.Application.Features.DocumentUpload.Commands.DeleteDocument;
public record class DeleteDocumentCommand(int Id) : IRequest<Unit>;
