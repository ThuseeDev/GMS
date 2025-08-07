using GMS.Reconciliation.Application.Contracts.Persistence;
using GMS.Reconciliation.Application.Contracts.Services;
using GMS.Reconciliation.Application.Exceptions;
using GMS.Reconciliation.Application.Models;
using GMS.Reconciliation.Domain.Common.Enums;
using MediatR;
using Microsoft.Extensions.Logging;

namespace GMS.Reconciliation.Application.Features.ReconciliationRequest.Commands.CreateReconciliationRequest;

public class CreateReconciliationRequestCommandHandler : IRequestHandler<CreateReconciliationRequestCommand, int>
{
    private readonly IFileService _uploadService;
    private readonly IMessageService _messageService;
    private readonly IReconciliationRequestRepository _repository;
    private readonly IDocumentUploadRepository _documentRepository;
    private readonly ILogger<CreateReconciliationRequestCommandHandler> _logger;

    public CreateReconciliationRequestCommandHandler(
        IFileService uploadService,
        IMessageService messageService,
        IReconciliationRequestRepository requestRepository,
        IDocumentUploadRepository documentRepository,
        ILogger<CreateReconciliationRequestCommandHandler> logger)
    {
        this._uploadService = uploadService;
        this._messageService = messageService;
        this._repository = requestRepository;
        this._documentRepository = documentRepository;
        this._logger = logger;
    }

    public async Task<int> Handle(CreateReconciliationRequestCommand request, CancellationToken cancellationToken)
    {
        Domain.ReconciliationRequest reconciliationRequest = new();
        var uploadedBlobFileNames = new List<string>();
        var uploadedFiles = new List<UplodedDocument>();

        try
        {
            CreateReconciliationRequestCommandValidator validator = new CreateReconciliationRequestCommandValidator();
            var validationResult = await validator.ValidateAsync(request, cancellationToken);

            if (validationResult!.Errors.Count != 0)
                throw new BadRequestException("Invalid Reconciliation Request", validationResult);

            reconciliationRequest.ReconciliationTypeId = (int)ReconciliationType.GmsVsCas;
            reconciliationRequest.EmployeeEmail = request.EmployeeEmail;
            reconciliationRequest.StatusId = (int)Status.InProgress;
            reconciliationRequest.DateFrom = request.Documents.Min(d => d.DateFrom);
            reconciliationRequest.DateTo = request.Documents.Max(d => d.DateTo);

            await this._repository.CreateAsync(reconciliationRequest);

            foreach (var doc in request.Documents)
            {
                var fileExtension = Path.GetExtension(doc.File.FileName);
                var fileNameWithExtension = $"{reconciliationRequest.Id}_{doc.DocumentType}_{Guid.NewGuid()}{fileExtension}";

                string filePath = await _uploadService.UploadFileAsync(fileNameWithExtension, doc.File);

                //Tracking blob storage files, in case of a rollback
                uploadedBlobFileNames.Add(fileNameWithExtension);             

                var document = new Domain.Document
                {
                    DateFrom = doc.DateFrom,
                    DateTo = doc.DateTo,
                    Path = filePath,
                    DocumentTypeId = (int)Enum.Parse<DocumentType>(doc.DocumentType),
                    UploadForId = (int)Enum.Parse<UploadFor>(doc.UploadFor),
                    ClientFileName = doc.File.FileName,
                    ReconciliationRequestId = reconciliationRequest.Id
                };

                await this._documentRepository.CreateAsync(document);

                uploadedFiles.Add(new UplodedDocument(document.Id, filePath, doc.DocumentType));
            }

            var servicebusMessage = new GMSServiceBusMessage()
            {
                ReconciliationRequestId = reconciliationRequest.Id,
                UploadedDocuments = uploadedFiles
            };

            await this._messageService.SendMessageAsync(servicebusMessage);
        }
        catch (Exception ex)
        {
            _logger.LogError($"Error occured while creating the reconciliation request. Message: {ex.Message}");

            try
            {
                foreach (var fileName in uploadedBlobFileNames)
                {
                    await _uploadService.DeleteFileAsync(fileName);
                }

                if (reconciliationRequest.Id != 0)
                {
                    await _documentRepository.DeleteAllAsync(reconciliationRequest.Id);
                    await _repository.DeleteAsync(reconciliationRequest);
                }
            }
            catch(Exception cleanupException)
            {
                throw new AggregateException("Error occured while cleaning up reconciliation request", ex, cleanupException);
            }

            // Rethrow to allow the global exception middleware to handle the original exception
            throw;
        }

        return reconciliationRequest.Id;
    }
}
