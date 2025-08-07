using AutoMapper;
using GMS.Reconciliation.Application.Contracts.Persistence;
using GMS.Reconciliation.Application.Exceptions;
using GMS.Reconciliation.Application.Features.ReconciliationRequest.Commands.CreateReconciliationRequest;
using MediatR;

namespace GMS.Reconciliation.Application.Features.Document.Queries.GetDocument;
public class GetDocumentQueryHandler : IRequestHandler<GetDocumentQuery, DocumentDto>
{
    private readonly IDocumentUploadRepository _repository;
    private readonly IMapper _mapper;

    public GetDocumentQueryHandler(
        IDocumentUploadRepository repository,
        IMapper mapper)
    {
        this._repository = repository;
        this._mapper = mapper;
    }
    public async Task<DocumentDto> Handle(GetDocumentQuery request, CancellationToken cancellationToken)
    {
        var result = await this._repository.GetByIdAsync(request.Id);

        if (result == null)
            throw new UnauthorizedAccessException();
            //changed as per the inforsec (Nir, Rohit, Sushovan) security review (the application should not disclose which files exist and which don't))
            //throw new NotFoundException(nameof(DocumentUpload), request.Id);

        var document = _mapper.Map<DocumentDto>(result);

        return document;
    }
}
