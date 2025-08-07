using AutoMapper;
using GMS.Reconciliation.Application.Features.ReconciliationRequest.Queries.GetReconciliationRequestAdminSummary;
using GMS.Reconciliation.Application.Features.ReconciliationRequest.Queries.GetReconciliationRequestList;
using GMS.Reconciliation.Application.Features.ReconciliationRequest.Queries.GetReconciliationRequestPagedList;
using GMS.Reconciliation.Domain;
using GMS.Reconciliation.Domain.ViewModels;

namespace GMS.Reconciliation.Application.MappingProfiles;
public class PagedResultProfile : Profile
{
    public PagedResultProfile()
    {
        CreateMap<PagedResult<ReconciliationRequest>, PagedResultDto<ReconciliationRequestDto>>().ReverseMap();
        CreateMap<PagedResult<ReconciliationAdminSummaryItem>, PagedResultDto<ReconciliationAdminSummaryItemDto>>().ReverseMap();
    }
}
