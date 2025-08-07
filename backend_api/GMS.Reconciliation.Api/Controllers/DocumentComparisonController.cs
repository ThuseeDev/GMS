using GMS.Reconciliation.Application.Common;
using GMS.Reconciliation.Application.Features.DocumentComparison.Commands.CreateComparisonResult;
using GMS.Reconciliation.Application.Features.DocumentComparison.Queries.GetComparisonResultList;
using GMS.Reconciliation.Application.Features.DocumentComparison.Queries.GetComparisonResultListDownload;
using GMS.Reconciliation.Application.Features.DocumentComparison.Queries.GetDownloadByRequestId;
using MediatR;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace GMS.Reconciliation.Api.Controllers;

[Authorize(Policy = "AdminOrUser")]
[Route("api/[controller]")]
[ApiController]
public class DocumentComparisonController : ControllerBase
{
    private readonly IMediator _mediator;

    public DocumentComparisonController(IMediator mediator)
    {
        this._mediator = mediator;
    }

    [HttpGet("{reconciliationRequestId}")]
    public async Task<ActionResult<List<ComparisonResultDto>>> Get(int reconciliationRequestId)
    {
        var employeeEmail = User.FindFirst(ClaimTypes.Upn)?.Value ?? string.Empty;
        var isAdmin = User.HasClaim(ClaimTypes.Role, GMSConstants.RoleAdmin);
        var comparisonResultList = await this._mediator.Send(new GetComparisonResultListQuery(reconciliationRequestId, employeeEmail, isAdmin));

        if (comparisonResultList == null)
            return NotFound();

        return Ok(comparisonResultList);
    }

    [HttpGet("Download/{reconciliationRequestId}")]
    public async Task<IActionResult> GetComparisonResultDownload(int reconciliationRequestId)
    {
        var employeeEmail = User.FindFirst(ClaimTypes.Upn)?.Value ?? string.Empty;
        var isAdmin = User.HasClaim(ClaimTypes.Role, GMSConstants.RoleAdmin);
        var comparisonResultList = await this._mediator.Send(new GetComparisonResultListDownloadQuery(reconciliationRequestId, employeeEmail, isAdmin));

        if (comparisonResultList == null)
            return NotFound();

        return File(comparisonResultList.Content, comparisonResultList.Details.ContentType, $"GMSReconciliationReport_{reconciliationRequestId}.docx");
    }

    [AllowAnonymous]
    //Allowed this as per the discussion with Rohit(infosec team)/Sushovan, Aniruda and Ananad(GMS Rcon team)
    //Since this will be only called by the GMS function app and further, it is protected via subnet and a managed identity
    //this could have been avoided by having the function app registered in azure AD to pass auth tokens
    //However, just complying with the above team opinion
    [HttpPost]
    public async Task<ActionResult> Post([FromQuery] CreateComparisonResultCommand command)
    {
        await _mediator.Send(command);
        return Created();
    }
}

