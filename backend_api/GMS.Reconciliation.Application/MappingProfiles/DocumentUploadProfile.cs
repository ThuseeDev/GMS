using AutoMapper;
using GMS.Reconciliation.Application.Features.ReconciliationRequest.Commands.CreateReconciliationRequest;
using GMS.Reconciliation.Domain;
using GMS.Reconciliation.Domain.Common.Enums;

namespace GMS.Reconciliation.Application.MappingProfiles;
public class DocumentUploadProfile: Profile
{
    public DocumentUploadProfile()
    {
        CreateMap<Document, DocumentDto>()
            .ForMember(x => x.UploadFor, opt => opt.MapFrom(source => Enum.GetName(typeof(UploadFor), source.UploadForId)))
            .ForMember(x => x.DocumentType, opt => opt.MapFrom(source => Enum.GetName(typeof(DocumentType), source.DocumentTypeId)));
    }
}
