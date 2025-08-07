using Azure.Storage.Blobs.Models;
using GMS.Reconciliation.Application.Contracts.Persistence;
using GMS.Reconciliation.Application.Contracts.Services;
using MediatR;
using System.Text;

namespace GMS.Reconciliation.Application.Features.DocumentComparison.Queries.GetComparisonResultListDownload;
public class GetComparisonResultListDownloadQueryHandler : IRequestHandler<GetComparisonResultListDownloadQuery, BlobDownloadStreamingResult /*byte[]*/>
{
    private readonly IComparisonResultRepository _repository;
    private readonly IReconciliationRequestRepository _requestRepository;
    private readonly IFileService _fileService;

    public GetComparisonResultListDownloadQueryHandler(
        IComparisonResultRepository repository, 
        IReconciliationRequestRepository requestRepository,
        IFileService fileService)
    {
        this._repository = repository;
        this._requestRepository = requestRepository;
        this._fileService = fileService;
    }
    public async Task<BlobDownloadStreamingResult/*byte[]*/> Handle(GetComparisonResultListDownloadQuery request, CancellationToken cancellationToken)
    {
        var reconciliationRequest = await this._requestRepository.GetByIdAsync(request.ReconciliationRequestId);

        if (reconciliationRequest == null)
            throw new UnauthorizedAccessException();
        //changed as per the inforsec (Nir, Rohit, Sushovan) security review (the application should not disclose which files exist and which don't))
        //throw new NotFoundException(nameof(ComparisonResult), request.ReconciliationRequestId);

        if (!request.isAdmin && !reconciliationRequest.EmployeeEmail.Equals(request.employeeEmail))
            throw new UnauthorizedAccessException();

        var reportFileName = Path.GetFileName(reconciliationRequest.FinalReportPath);

        var downloadableBlob = await _fileService.DownloadFileAsync(reportFileName!);

        return downloadableBlob;

        //var data = await _repository.GetAllByRequestIdAsync(request.ReconciliationRequestId);

        //if (data == null)
        //    throw new NotFoundException(nameof(ComparisonResult), request.ReconciliationRequestId); ;

        //var jsonData = JsonSerializer.Serialize(data);

        //byte[] bytes = CsvHelper.GenerateCsv(data);

        //return bytes;

        //return new FileContentResult(bytes, "application/json")
        //{
        //    FileDownloadName = "comparisonresult.json"
        //};


    }
}

public static class CsvHelper
{
    public static byte[] GenerateCsv<T>(IEnumerable<T> data)
    {
        var stringBuilder = new StringBuilder();
        var properties = typeof(T).GetProperties();

        // Add header row
        stringBuilder.AppendLine(string.Join(",", properties.Select(p => p.Name)));

        // Add data rows
        foreach (var item in data)
        {
            var values = properties.Select(p => p.GetValue(item, null)?.ToString()?.Replace(",", ";").Replace("\r\n", ""));
            stringBuilder.AppendLine(string.Join(",", values));
        }

        return Encoding.UTF8.GetBytes(stringBuilder.ToString());
    }
}
