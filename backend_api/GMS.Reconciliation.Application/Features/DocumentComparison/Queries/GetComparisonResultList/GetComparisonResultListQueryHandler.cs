using AutoMapper;
using GMS.Reconciliation.Application.Contracts.Persistence;
using GMS.Reconciliation.Application.Exceptions;
using GMS.Reconciliation.Application.Features.DocumentComparison.Queries.GetDownloadByRequestId;
using GMS.Reconciliation.Domain;
using MediatR;

namespace GMS.Reconciliation.Application.Features.DocumentComparison.Queries.GetComparisonResultList;
public class GetComparisonResultListQueryHandler : IRequestHandler<GetComparisonResultListQuery, List<ComparisonResultDto>>
{
    private readonly IComparisonResultRepository _repository;
    private readonly IReconciliationRequestRepository _reconciliationRequestRepository;
    private readonly IMapper _mapper;

    public GetComparisonResultListQueryHandler(
        IComparisonResultRepository repository,
        IReconciliationRequestRepository reconciliationRequestRepository,
        IMapper mapper)
    {
        _repository = repository;
        _reconciliationRequestRepository = reconciliationRequestRepository;
        _mapper = mapper;
    }

    public async Task<List<ComparisonResultDto>> Handle(GetComparisonResultListQuery request, CancellationToken cancellationToken)
    {
        var reconciliationRequest = await _reconciliationRequestRepository.GetByIdAsync(request.ReconciliationRequestId);

        if (reconciliationRequest == null)
            throw new UnauthorizedAccessException();
        //changed as per the inforsec (Nir, Rohit, Sushovan) security review (the application should not disclose which files exist and which don't))
        //throw new NotFoundException(nameof(ReconciliationRequest), request.ReconciliationRequestId);

        if (!request.isAdmin && !reconciliationRequest.EmployeeEmail.Equals(request.employeeEmail))
            throw new UnauthorizedAccessException();
        
        var data = await _repository.GetAllByRequestIdAsync(request.ReconciliationRequestId);

        if (data == null)
            throw new UnauthorizedAccessException();
            //changed as per the inforsec (Nir, Rohit, Sushovan) security review (the application should not disclose which files exist and which don't))
            //throw new NotFoundException(nameof(ComparisonResult), request.ReconciliationRequestId);
        
        var returnList = _mapper.Map<List<ComparisonResultDto>>(data);

        return returnList;
    }
}
