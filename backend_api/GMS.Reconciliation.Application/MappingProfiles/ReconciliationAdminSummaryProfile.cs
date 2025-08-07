using AutoMapper;
using GMS.Reconciliation.Application.Features.ReconciliationRequest.Queries.GetReconciliationAdminSummaryRequest;
using GMS.Reconciliation.Domain.ViewModels;

namespace GMS.Reconciliation.Application.MappingProfiles;
public class ReconciliationAdminSummaryProfile : Profile
{
    public ReconciliationAdminSummaryProfile()
    {
        CreateMap<ReconciliationAdminSummary, ReconciliationAdminSummaryDto>().ReverseMap();
    }
}
