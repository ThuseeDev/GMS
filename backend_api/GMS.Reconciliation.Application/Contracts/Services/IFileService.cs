using Azure.Storage.Blobs.Models;
using Microsoft.AspNetCore.Http;

namespace GMS.Reconciliation.Application.Contracts.Services;

public interface IFileService
{
    Task<string> UploadFileAsync(string namePrefix, IFormFile file);
    Task UploadFilesAsync(string namePrefix, List<IFormFile> files);
    Task<string> UploadFileAsync(string fileName, MemoryStream stream);
    Task<bool> DeleteFileAsync(string fileName);
    Task<BlobDownloadStreamingResult> DownloadFileAsync(string fileName);
}
