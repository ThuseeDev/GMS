using Azure.Storage.Blobs.Models;
using MediatR;

namespace GMS.Reconciliation.Application.Features.DocumentComparison.Queries.GetComparisonResultListDownload;
public record GetComparisonResultListDownloadQuery(int ReconciliationRequestId, string employeeEmail, bool isAdmin) : IRequest<BlobDownloadStreamingResult>; //IRequest<byte[]>;
