using GMS.Reconciliation.Application.Contracts.Persistence;
using GMS.Reconciliation.Application.Contracts.Services;
using GMS.Reconciliation.Application.Exceptions;
using MediatR;

namespace GMS.Reconciliation.Application.Features.ReconciliationRequest.Commands.DeleteReconciliationRequest;
public class DeleteReconciliationRequestCommandHandler : IRequestHandler<DeleteReconciliationRequestCommand, Unit>
{
    private readonly IReconciliationRequestRepository _repository;
    private readonly IDocumentUploadRepository _documentRepository;
    private readonly IFileService _uploadService;

    public DeleteReconciliationRequestCommandHandler(
        IReconciliationRequestRepository repository,
        IDocumentUploadRepository documentRepository,
        IFileService uploadService)
    {
        this._repository = repository;
        this._documentRepository = documentRepository;
        this._uploadService = uploadService;
    }
    public async Task<Unit> Handle(DeleteReconciliationRequestCommand request, CancellationToken cancellationToken)
    {
        var reconciliationRequest = await _repository.GetByIdAsync(request.Id);

        if (reconciliationRequest == null)
            throw new UnauthorizedAccessException();
            //changed as per the inforsec (Nir, Rohit, Sushovan) security review (the application should not disclose which files exist and which don't))
            //throw new NotFoundException(nameof(ReconciliationRequest), request.Id);

        List<Domain.Document> documents = await _documentRepository.GetAllByReconciliationRequestIdAsync(request.Id);

        foreach (var document in documents) 
        {
            var fileName = Path.GetFileName(document.Path);
            await _uploadService.DeleteFileAsync(fileName);
        }

        await _documentRepository.DeleteAllAsync(reconciliationRequest.Id);
        await _repository.DeleteAsync(reconciliationRequest);
        
        return Unit.Value;
    }
}
