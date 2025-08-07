using GMS.Reconciliation.Api.Models;
using GMS.Reconciliation.Application.Contracts.Services;
using GMS.Reconciliation.Application.Exceptions;
using GMS.Reconciliation.Domain;
using Newtonsoft.Json;
using System.Net;

namespace GMS.Reconciliation.Api.Middleware;

public class ExceptionMiddleware
{
    private readonly RequestDelegate _next;
    private readonly ILogger<ExceptionMiddleware> _logger;
    public ILogService? LogService { get; set; }

    public ExceptionMiddleware(RequestDelegate next, ILogger<ExceptionMiddleware> logger)
    {
        this._next = next;
        this._logger = logger;
    }

    public async Task InvokeAsync(HttpContext context, IServiceProvider provider)
    {
        try 
        {
            await _next(context);
        }
        catch(Exception ex)
        {
            using var scope = provider.CreateScope();
            LogService = scope.ServiceProvider.GetRequiredService<ILogService>();

            await HandleExceptionAsync(context, ex);
        }
    }   

    private async Task HandleExceptionAsync(HttpContext context, Exception ex)
    {
        HttpStatusCode statusCode = HttpStatusCode.InternalServerError;
        CustomProblemDetails problem = new();

        switch (ex)
        {
            case BadRequestException badRequestException:
                statusCode = HttpStatusCode.BadRequest;
                problem = new CustomProblemDetails
                {
                    Title = badRequestException.Message,
                    Status = (int)statusCode,
                    Detail = badRequestException.InnerException?.Message,
                    Type = nameof(BadRequestException),
                    Errors = badRequestException.ValidationErrors
                };
                break;
            case NotFoundException notFoundException:
                statusCode = HttpStatusCode.NotFound;
                problem = new CustomProblemDetails
                {
                    Title = notFoundException.Message,
                    Status = (int)statusCode,
                    Detail = notFoundException.InnerException?.Message,
                    Type = nameof(NotFoundException)
                };
                break;
            case UnauthorizedAccessException unauthorizedAccessException:
                statusCode = HttpStatusCode.Unauthorized;
                problem = new CustomProblemDetails
                {
                    Title = unauthorizedAccessException.Message,
                    Status = (int)statusCode,
                    Detail = unauthorizedAccessException.InnerException?.Message,
                    Type = nameof(UnauthorizedAccessException)
                };
                break;
            default:
                problem = new CustomProblemDetails
                {
                    Title = ex.Message,
                    Status = (int)statusCode,
                    Detail = ex.Message, //checkmarx ex.StackTrace,
                    Type = nameof(HttpStatusCode.InternalServerError)
                };
                break;
        }

        context.Response.StatusCode = (int)statusCode;
        var logMessage = JsonConvert.SerializeObject(problem);
        _logger.LogError(logMessage);

        if (LogService != null)
        {
            var request = context.Request;
            var errorLog = new ErrorLog()
            {
                EntityName = request.Path,
                ActionName = request.Method,
                StatusCode = (int)statusCode,
                Message = ex.Message,
                Timestamp = DateTime.Now
            };
            await LogService.LogAsync(errorLog);
        }

        //This is a requirement of Checkmarx tool
        //HSTS and Https redirection are already applied at a global level in program.cs file
        //However, due to the static nature of Checkmarx tool, it still complains non HSTS compliance in the section "context.Response.WriteAsJsonAsync(problem)"
        //Added this response header to neutralize the error 
        context.Response.Headers["Strict-Transport-Security"] = "max-age=31536000; includeSubDomains; preload";
        await context.Response.WriteAsJsonAsync(problem);
    }
}
