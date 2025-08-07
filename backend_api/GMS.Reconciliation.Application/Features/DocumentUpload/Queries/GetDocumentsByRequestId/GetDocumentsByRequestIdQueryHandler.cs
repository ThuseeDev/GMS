using AutoMapper;
using GMS.Reconciliation.Application.Contracts.Persistence;
using GMS.Reconciliation.Application.Features.DocumentUpload.Queries.GetDocumentsByReconciliationRequestId;
using GMS.Reconciliation.Application.Features.ReconciliationRequest.Commands.CreateReconciliationRequest;
using MediatR;

namespace GMS.Reconciliation.Application.Features.DocumentUpload.Queries.GetDocumentsByRequestId;
public class GetDocumentsByRequestIdQueryHandler : IRequestHandler<GetDocumentsByRequestIdQuery, List<DocumentDto>>
{
    private readonly IDocumentUploadRepository _repository;
    private readonly IMapper _mapper;

    public GetDocumentsByRequestIdQueryHandler(IDocumentUploadRepository repository, IMapper mapper)
    {
        this._repository = repository;
        this._mapper = mapper;
    }
    public async Task<List<DocumentDto>> Handle(GetDocumentsByRequestIdQuery request, CancellationToken cancellationToken)
    {
        List<Domain.Document> documents = await _repository.GetAllByReconciliationRequestIdAsync(request.RequestId);
        List<DocumentDto> returnList = this._mapper.Map<List<DocumentDto>>(documents);

        return returnList;
    }
}
