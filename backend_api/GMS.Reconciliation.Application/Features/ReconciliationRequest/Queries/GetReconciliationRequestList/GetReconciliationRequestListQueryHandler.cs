using AutoMapper;
using GMS.Reconciliation.Application.Contracts.Persistence;
using MediatR;

namespace GMS.Reconciliation.Application.Features.ReconciliationRequest.Queries.GetReconciliationRequestList;

public class GetReconciliationRequestListQueryHandler : IRequestHandler<GetReconciliationRequestListQuery, List<ReconciliationRequestDto>>
{
    private readonly IReconciliationRequestRepository _repository;
    private readonly IMapper _mapper;

    public GetReconciliationRequestListQueryHandler(
        IReconciliationRequestRepository repository,
        IMapper mapper)
    {
        this._repository = repository;
        this._mapper = mapper;
    }
    public async Task<List<ReconciliationRequestDto>> Handle(GetReconciliationRequestListQuery request, CancellationToken cancellationToken)
    {
        var requestList = await this._repository.GetByEmployeeEmailAsync(request.EmployeeEmail);
        var returnList = this._mapper.Map<List<ReconciliationRequestDto>>(requestList);
        
        return returnList;
    }
}
