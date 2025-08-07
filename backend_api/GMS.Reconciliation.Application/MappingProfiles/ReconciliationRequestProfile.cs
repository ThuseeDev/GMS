using AutoMapper;
using GMS.Reconciliation.Application.Features.ReconciliationRequest.Queries.GetReconciliationRequestList;
using GMS.Reconciliation.Domain;
using GMS.Reconciliation.Domain.Common.Enums;

namespace GMS.Reconciliation.Application.MappingProfiles
{
    public class ReconciliationRequestProfile : Profile
    {
        public ReconciliationRequestProfile()
        {
            CreateMap<ReconciliationRequest, ReconciliationRequestDto>()
                .ForMember(x => x.Status, opt => opt.MapFrom(source => Enum.GetName(typeof(Status), source.StatusId)))
                .ForMember(y => y.ReconciliationType, opt => opt.MapFrom(source => Enum.GetName(typeof(ReconciliationType), source.ReconciliationTypeId)))
                .ForMember(z => z.ReportComplianceStatus, opt => opt.MapFrom(source => Enum.GetName(typeof(ComplianceStatus), source.ReportComplianceStatusId!)))
                .ReverseMap();
        }
    }
}
