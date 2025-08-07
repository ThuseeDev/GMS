using AutoMapper;
using GMS.Reconciliation.Application.Contracts.Persistence;
using GMS.Reconciliation.Application.Exceptions;
using GMS.Reconciliation.Application.Features.ReconciliationRequest.Queries.GetReconciliationAdminSummaryRequest;
using MediatR;

namespace GMS.Reconciliation.Application.Features.ReconciliationRequest.Queries.GetReconciliationRequestAdminSummary;
public class GetReconciliationAdminSummaryRequestQueryHandler : IRequestHandler<GetReconciliationAdminSummaryRequestQuery, ReconciliationAdminSummaryDto>
{
    private readonly IReadRepository _readRepository;
    private readonly IMapper _mapper;

    public GetReconciliationAdminSummaryRequestQueryHandler(IReadRepository readRepository, IMapper mapper)
    {
        this._readRepository = readRepository;
        this._mapper = mapper;
    }

    public async Task<ReconciliationAdminSummaryDto> Handle(GetReconciliationAdminSummaryRequestQuery request, CancellationToken cancellationToken)
    {
        var validator = new GetReconciliationAdminSummaryRequestQueryValidator();
        var validationResult = await validator.ValidateAsync(request, cancellationToken);

        if (validationResult!.Errors.Count != 0)
            throw new BadRequestException("Invalid Reconciliation Admin Summary Request", validationResult);

        var adminSummaryList = await this._readRepository.GetReconciliationRequestAdminSummary(
                request.Id,
                request.EmployeeEmail,
                request.RequestStatusId,
                request.ReportComplianceStatusId,
                request.DateFrom,
                request.DateTo,
                request.PageSize,
                request.PageNumber);

        if (adminSummaryList == null)
            throw new UnauthorizedAccessException();
            //changed as per the inforsec (Nir, Rohit, Sushovan) security review (the application should not disclose which files exist and which don't))
            //throw new NotFoundException(nameof(ReconciliationRequest) ,request.Id);
        
        return _mapper.Map<ReconciliationAdminSummaryDto>(adminSummaryList);
    }
}
