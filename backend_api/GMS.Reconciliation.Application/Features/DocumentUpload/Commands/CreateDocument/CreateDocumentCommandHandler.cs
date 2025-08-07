using GMS.Reconciliation.Application.Contracts.Persistence;
using GMS.Reconciliation.Application.Contracts.Services;
using GMS.Reconciliation.Application.Exceptions;
using GMS.Reconciliation.Domain.Common.Enums;
using MediatR;

namespace GMS.Reconciliation.Application.Features.DocumentUpload.Commands.CreateDocument;

public class CreateDocumentCommandHandler : IRequestHandler<CreateDocumentCommand, int>
{
    private readonly IFileService _service;
    private readonly IDocumentUploadRepository _documentRepository;

    public CreateDocumentCommandHandler(IFileService service,
        IDocumentUploadRepository documentRepository)
    {
        _service = service;
        _documentRepository = documentRepository;
    }
    public async Task<int> Handle(CreateDocumentCommand request, CancellationToken cancellationToken)
    {
        DocumentValidator validator = new DocumentValidator();
        var validationResult = await validator.ValidateAsync(request);

        if (!validationResult.IsValid)
            throw new BadRequestException(nameof(DocumentUpload), validationResult);

        var fileExtension = Path.GetExtension(request.File.FileName);
        var fileNameWithExtension = $"{request.ReconciliationRequestId}_{request.DocumentType}_{Guid.NewGuid()}{fileExtension}";

        string filePath = await _service.UploadFileAsync(fileNameWithExtension, request.File);

        var document = new Domain.Document
        {
            DateFrom = request.DateFrom,
            DateTo = request.DateTo,
            Path = filePath,
            DocumentTypeId = (int)Enum.Parse<DocumentType>(request.DocumentType),
            UploadForId = (int)Enum.Parse<UploadFor>(request.UploadFor),
            ClientFileName = request.File.FileName,
            ReconciliationRequestId = request.ReconciliationRequestId
        };

        await _documentRepository.CreateAsync(document);
        return document.Id;
    }
}
