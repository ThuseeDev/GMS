using AutoMapper;
using GMS.Reconciliation.Application.Features.ReconciliationRequest.Queries.GetReconciliationRequestAdminSummary;
using GMS.Reconciliation.Domain.Common.Enums;
using GMS.Reconciliation.Domain.ViewModels;

namespace GMS.Reconciliation.Application.MappingProfiles;
public class ReconciliationRequestAdminSummaryProfile : Profile
{
    public ReconciliationRequestAdminSummaryProfile()
    {
        CreateMap<ReconciliationAdminSummaryItem, ReconciliationAdminSummaryItemDto>()
            .ForMember(dest => dest.RequestStatus, opt => opt.MapFrom(source => Enum.GetName(typeof(Status), source.StatusId)))
            .ForMember(dest => dest.ReportComplianceStatus, opt => opt.MapFrom(source => Enum.GetName(typeof(ComplianceStatus), source.ComplianceStatusId!)))
            .ReverseMap();
    }
}
