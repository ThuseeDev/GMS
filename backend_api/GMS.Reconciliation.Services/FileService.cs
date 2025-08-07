using Azure.Identity;
using Azure.Storage.Blobs;
using Azure.Storage.Blobs.Models;
using GMS.Reconciliation.Application.Contracts.Services;
using Microsoft.AspNetCore.Http;

namespace GMS.Reconciliation.Services;

public class FileService : IFileService
{
    //private readonly string _blobConnectionString;
    private readonly string _blobUrl;
    private readonly string _containerName;

    public FileService(
        string blobUrl,
        string containerName)
    {
        this._blobUrl = blobUrl;
        this._containerName = containerName;
    }
            
    public async Task<bool> DeleteFileAsync(string fileName)
    {
        BlobServiceClient blobServiceClient = new BlobServiceClient(new Uri(this._blobUrl), new DefaultAzureCredential());
        BlobContainerClient containerClient = blobServiceClient.GetBlobContainerClient(this._containerName);
        BlobClient blobClient = containerClient.GetBlobClient(fileName);

        return await blobClient.DeleteIfExistsAsync();
    }

    public async Task<string> UploadFileAsync(string fileName, IFormFile file)
    {
        BlobServiceClient blobServiceClient = new BlobServiceClient(new Uri(this._blobUrl), new DefaultAzureCredential()); //new AzureCliCredential());
        BlobContainerClient containerClient = blobServiceClient.GetBlobContainerClient(this._containerName);
        
        var blobClient = containerClient.GetBlobClient(fileName);
        using var stream = file.OpenReadStream();
        await blobClient.UploadAsync(stream, overwrite: true);

        return blobClient.Uri.ToString();
    }

    public async Task UploadFilesAsync(string namePrefix, List<IFormFile> files)
    {
        BlobServiceClient blobServiceClient = new BlobServiceClient(new Uri(this._blobUrl), new DefaultAzureCredential());
        BlobContainerClient containerClient = blobServiceClient.GetBlobContainerClient(this._containerName);

        foreach (IFormFile file in files)
        {
            var blobClient = containerClient.GetBlobClient($"{namePrefix}_{Guid.NewGuid()}");

            using var stream = file.OpenReadStream();

            await blobClient.UploadAsync(stream);
            await blobClient.SetHttpHeadersAsync(new BlobHttpHeaders
            {
                ContentType = file.ContentType,
            });
        }
    }

    public async Task<string> UploadFileAsync(string fileName, MemoryStream stream)
    {
        BlobServiceClient blobServiceClient = new BlobServiceClient(new Uri(this._blobUrl), new DefaultAzureCredential());
        BlobContainerClient containerClient = blobServiceClient.GetBlobContainerClient(this._containerName);

        var blobClient = containerClient.GetBlobClient(fileName);
        stream.Position = 0;
        await blobClient.UploadAsync(stream, overwrite: true);
        
        return blobClient.Uri.ToString();
    }

    public async Task<BlobDownloadStreamingResult> DownloadFileAsync(string fileName)
    {
        BlobServiceClient blobServiceClient = new BlobServiceClient(new Uri(this._blobUrl), new DefaultAzureCredential());
        BlobContainerClient containerClient = blobServiceClient.GetBlobContainerClient(this._containerName);
        BlobClient blobClient = containerClient.GetBlobClient(fileName);

        //if(!await blobClient.ExistsAsync())
        //    return NotFound();

        var response = await blobClient.DownloadStreamingAsync();

        return response;
    }
}
