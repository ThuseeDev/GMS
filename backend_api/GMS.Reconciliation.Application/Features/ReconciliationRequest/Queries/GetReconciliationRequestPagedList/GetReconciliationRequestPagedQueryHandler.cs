using AutoMapper;
using GMS.Reconciliation.Application.Common;
using GMS.Reconciliation.Application.Contracts.Persistence;
using GMS.Reconciliation.Application.Exceptions;
using GMS.Reconciliation.Application.Features.ReconciliationRequest.Queries.GetReconciliationRequestList;
using MediatR;

namespace GMS.Reconciliation.Application.Features.ReconciliationRequest.Queries.GetReconciliationRequestPagedList;
public class GetReconciliationRequestPagedQueryHandler : IRequestHandler<GetReconciliationRequestPagedQuery, PagedResultDto<ReconciliationRequestDto>>
{
    private readonly IReconciliationRequestRepository _repository;
    private readonly IMapper _mapper;

    public GetReconciliationRequestPagedQueryHandler(
        IReconciliationRequestRepository repository,
        IMapper mapper)
    {
        this._repository = repository;
        this._mapper = mapper;
    }
    public async Task<PagedResultDto<ReconciliationRequestDto>> Handle(GetReconciliationRequestPagedQuery request, CancellationToken cancellationToken)
    {
        var validator = new GetReconciliationRequestPagedQueryValidator();
        var validationResult = await validator.ValidateAsync(request, cancellationToken);

        if (validationResult!.Errors.Count > 0)
            throw new BadRequestException(nameof(GetReconciliationRequestPagedList), validationResult);

        var isAdmin = request.Roles?.Any(c => c.Value == GMSConstants.RoleAdmin) ?? false;

        var data = isAdmin ? 
            await this._repository.GetPagedAsync(request.PageSize, request.PageNumber)
            : await this._repository.GetPagedByEmployeeEmailAsync(request.EmployeeEmail, request.PageSize, request.PageNumber);
        
        return this._mapper.Map<PagedResultDto<ReconciliationRequestDto>>(data);
    }
}
