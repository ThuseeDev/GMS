using GMS.Reconciliation.Application.Common;
using GMS.Reconciliation.Application.Contracts.Persistence;
using GMS.Reconciliation.Application.Contracts.Services;
using GMS.Reconciliation.Domain;
using GMS.Reconciliation.Domain.Common.Enums;
using MediatR;

namespace GMS.Reconciliation.Application.Features.DocumentComparison.Commands.CreateComparisonResult;
public class CreateComparisonResultCommandHandler : IRequestHandler<CreateComparisonResultCommand, Unit>
{
    private readonly IDocumentExtractRepository _documentExtractRepository;
    private readonly IDocumentUploadRepository _documentUploadRepository;
    private readonly IComparisonResultRepository _comparisonResultRepository;
    private readonly IReconciliationRequestRepository _requestRepository;
    private readonly IFileService _fileUploadService;
    private readonly IReportService _reportService;

    public CreateComparisonResultCommandHandler(
        IDocumentExtractRepository documentExtractRepository,
        IDocumentUploadRepository documentUploadRepository,
        IComparisonResultRepository comparisonResultRepository,
        IReconciliationRequestRepository requestRepository,
        IFileService fileUploadService,
        IReportService reportService)
    {
        _documentExtractRepository = documentExtractRepository;
        _documentUploadRepository = documentUploadRepository;
        _comparisonResultRepository = comparisonResultRepository;
        _requestRepository = requestRepository;
        _fileUploadService = fileUploadService;
        _reportService = reportService;
    }
    public async Task<Unit> Handle(CreateComparisonResultCommand request, CancellationToken cancellationToken)
    {
        try
        {
            var resultList = new List<ComparisonResult>();

            var documents = await _documentUploadRepository.GetAllByReconciliationRequestIdAsync(request.ReconciliationRequestId);

            if (!documents.Any())
                throw new Exception(GMSConstants.ReportNoDocuments);

            var allData = new Dictionary<string, string>();
            var docsWithExtracts = new Dictionary<int, Dictionary<string, string>>();

            foreach (Domain.Document doc in documents)
            {
                var docExtracts = await _documentExtractRepository.GetDocumentDataAsync(doc.Id);
                docsWithExtracts.Add(doc.Id, docExtracts);
            }

            //DocumentTypeId -> 0 is the GMS document type
            var gmsDocument = documents.FirstOrDefault(d => d.DocumentTypeId == 0);

            if (gmsDocument == null || docsWithExtracts[gmsDocument.Id].Count == 0)
                throw new Exception(GMSConstants.ReportNoGMSExtracts);

            if (!docsWithExtracts.Any(x => x.Key != gmsDocument.Id && x.Value.Count > 0))
                throw new Exception(GMSConstants.ReportNoCASExtracts);

            foreach (var docExtract in docsWithExtracts.Values)
            {
                foreach (var pairs in docExtract)
                {
                    allData[pairs.Key] = pairs.Value;
                }
            }

            foreach (var data in allData)
            {
                var fileName = string.Empty;
                var isInGMS = docsWithExtracts[gmsDocument.Id].ContainsKey(data.Key);
                var isInCAS = IsDataAvailable(data.Key, docsWithExtracts.Where(x => x.Key != gmsDocument.Id).ToDictionary(), documents, out fileName);

                resultList.Add(new ComparisonResult
                {
                    ReconciliationRequestId = request.ReconciliationRequestId,
                    KeyColumnValue = data.Key,
                    DisplayColumnValue = data.Value,
                    ConclusionId = isInGMS && isInCAS
                        ? (int)ComparisonConclusion.Matching//GMSConstants.ReportMatching 
                        : isInGMS && !isInCAS
                            ? (int)ComparisonConclusion.MissingInCAS //GMSConstants.ReportMissingInCAS 
                            : (int)ComparisonConclusion.MissingInGMS, //string.Format(GMSConstants.ReportMissingInGMS, fileName),
                    ActionRequiredId = isInGMS && isInCAS
                        ? (int) ComparisonAction.NoAction //GMSConstants.ReportNoAction 
                        : isInGMS && !isInCAS
                            ? (int)ComparisonAction.UpdateDisposalGMS //GMSConstants.ReportUpdateDisposalGMS 
                            : (int)ComparisonAction.UpdateGMS, //GMSConstants.ReportUpdateGMS,
                    Remarks = fileName
                });
            }

            await _comparisonResultRepository.DeleteByRequestId(request.ReconciliationRequestId);
            await _comparisonResultRepository.CreateRangeAsync(resultList);

            var reconciliationRequest = await _requestRepository.GetByIdAsync(request.ReconciliationRequestId);
            reconciliationRequest.StatusId = (int)Status.Completed;
            reconciliationRequest.DateCompleted = DateTime.Now;
            reconciliationRequest.FinalReportPath = await UploadReconciliationReport(reconciliationRequest, resultList); ;
            reconciliationRequest.ReportComplianceStatusId = 
                resultList.Any(r => r.ConclusionId != (int)ComparisonConclusion.Matching) 
                    ? resultList.Any(r => r.ConclusionId == (int)ComparisonConclusion.MissingInGMS)
                        ? (int)ComplianceStatus.NonCompliance 
                        : (int)ComplianceStatus.GMSExclusive             
                    : (int)ComplianceStatus.Compliance;

            await _requestRepository.UpdateAsync(reconciliationRequest);

            return Unit.Value;
        }
        catch(Exception ex)
        {
            var reconciliationRequest = await _requestRepository.GetByIdAsync(request.ReconciliationRequestId);

            if (reconciliationRequest != null)
            {
                reconciliationRequest.StatusId = (int)Status.Failed;
                reconciliationRequest.ReportComplianceStatusId = null;
                reconciliationRequest.Remarks += ex.Message;
                await _requestRepository.UpdateAsync(reconciliationRequest);
            }

            throw;
        }
        finally
        {
            await CleanupBlobFiles(request.ReconciliationRequestId);
        }
    }

    private async Task<string> UploadReconciliationReport(Domain.ReconciliationRequest reconciliationRequest, List<ComparisonResult> resultList)
    {
        var stream = _reportService.GenerateReport(reconciliationRequest, resultList);
        return await _fileUploadService.UploadFileAsync(
            string.Format(GMSConstants.ReportReconciliationReportName, reconciliationRequest.Id),
            stream);
    }

    private async Task CleanupBlobFiles(int reconciliationRequestId)
    {
        var documents = await _documentUploadRepository.GetAllByReconciliationRequestIdAsync(reconciliationRequestId);
        var deleteTasks = documents.Select(doc => _fileUploadService.DeleteFileAsync(Path.GetFileName(doc.Path)));
        await Task.WhenAll(deleteTasks);
    }

    private bool IsDataAvailable(string text, Dictionary<int, Dictionary<string, string>> data, List<Domain.Document> documents, out string fileName)
    {
        bool isAvailable = false;
        fileName = string.Empty;

        foreach (var dict in data)
        {
            isAvailable = dict.Value.ContainsKey(text);

            if (isAvailable)
            {
                fileName = documents.FirstOrDefault(d => d.Id == dict.Key)!.ClientFileName;
                break;
            }
        }

        return isAvailable;
    }

    private List<string> SplitIntoList(string text, char splitCharacter)
    {
        var listString = new List<string>();
        listString = text.Split(splitCharacter).ToList();

        return listString;
    }
}
