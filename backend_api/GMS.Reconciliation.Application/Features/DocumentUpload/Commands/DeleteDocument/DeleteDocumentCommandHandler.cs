using GMS.Reconciliation.Application.Contracts.Persistence;
using GMS.Reconciliation.Application.Exceptions;
using MediatR;

namespace GMS.Reconciliation.Application.Features.DocumentUpload.Commands.DeleteDocument;
public class DeleteDocumentCommandHandler : IRequestHandler<DeleteDocumentCommand, Unit>
{
    private readonly IDocumentUploadRepository _repository;

    public DeleteDocumentCommandHandler(IDocumentUploadRepository repository)
    {
        _repository = repository;
    }
    public async Task<Unit> Handle(DeleteDocumentCommand request, CancellationToken cancellationToken)
    {
        var document = await _repository.GetByIdAsync(request.Id);

        if (document == null)
            throw new UnauthorizedAccessException();
            //changed as per the inforsec (Nir, Rohit, Sushovan) security review (the application should not disclose which files exist and which don't))
            //throw new NotFoundException(nameof(DocumentUpload), request.Id);

        await _repository.DeleteAsync(document);

        return Unit.Value;
    }
}