using AutoMapper;
using GMS.Reconciliation.Application.Features.DocumentComparison.Queries.GetDownloadByRequestId;
using GMS.Reconciliation.Domain;
using Microsoft.Extensions.Primitives;

namespace GMS.Reconciliation.Application.MappingProfiles;
public class ComparisonResultProfile : Profile
{
    public ComparisonResultProfile()
    {
        CreateMap<ComparisonResult, ComparisonResultDto>().ReverseMap();
    }
}
