using AutoMapper;
using GMS.Reconciliation.Application.Common;
using GMS.Reconciliation.Application.Contracts.Persistence;
using GMS.Reconciliation.Application.Exceptions;
using GMS.Reconciliation.Application.Features.ReconciliationRequest.Queries.GetReconciliationRequestList;
using MediatR;

namespace GMS.Reconciliation.Application.Features.ReconciliationRequest.Queries.GetReconciliationRequest;
internal class GetReconciliationRequestQueryHandler : IRequestHandler<GetReconciliationRequestQuery, ReconciliationRequestDto>
{
    private readonly IReconciliationRequestRepository _repository;
    private readonly IMapper _mapper;

    public GetReconciliationRequestQueryHandler(
        IReconciliationRequestRepository repository,
        IMapper mapper)
    {
        this._repository = repository;
        this._mapper = mapper;
    }
    public async Task<ReconciliationRequestDto> Handle(GetReconciliationRequestQuery request, CancellationToken cancellationToken)
    {
        var isAdmin = request.Roles?.Any(c => c.Value == GMSConstants.RoleAdmin) ?? false;

        var result = await this._repository.GetByIdAsync(request.Id);

        if (result == null)
            throw new UnauthorizedAccessException();
            //changed as per the inforsec (Nir, Rohit, Sushovan) security review (the application should not disclose which files exist and which don't))
            //throw new NotFoundException(nameof(ReconciliationRequest), request.Id);

        if (!isAdmin && result.EmployeeEmail != request.EmployeeEmail)
            throw new UnauthorizedAccessException("The user has no permission");

        return this._mapper.Map<ReconciliationRequestDto>(result);
    }
}
