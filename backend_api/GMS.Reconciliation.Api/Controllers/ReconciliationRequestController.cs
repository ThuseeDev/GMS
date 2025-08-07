using GMS.Reconciliation.Application.Common;
using GMS.Reconciliation.Application.Features.ReconciliationRequest.Commands.CreateReconciliationRequest;
using GMS.Reconciliation.Application.Features.ReconciliationRequest.Commands.DeleteReconciliationRequest;
using GMS.Reconciliation.Application.Features.ReconciliationRequest.Queries.GetReconciliationAdminSummaryRequest;
using GMS.Reconciliation.Application.Features.ReconciliationRequest.Queries.GetReconciliationRequest;
using GMS.Reconciliation.Application.Features.ReconciliationRequest.Queries.GetReconciliationRequestAdminSummary;
using GMS.Reconciliation.Application.Features.ReconciliationRequest.Queries.GetReconciliationRequestList;
using GMS.Reconciliation.Application.Features.ReconciliationRequest.Queries.GetReconciliationRequestPagedList;
using MediatR;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace GMS.Reconciliation.Api.Controllers
{
    [Authorize(Policy ="AdminOrUser")]
    [Route("api/[controller]")]
    [ApiController]
    public class ReconciliationRequestController : ControllerBase
    {
        private readonly IMediator _mediator;

        public ReconciliationRequestController(IMediator mediator)
        {
            this._mediator = mediator;
        }

        [HttpGet]
        public async Task<ActionResult<List<ReconciliationRequestDto>>> Get()
        {
            var roles = User.Claims.Where(c => c.Type == ClaimTypes.Role).ToList();
            var employeeEmail = User.FindFirst(ClaimTypes.Upn)?.Value ?? string.Empty;

            var request =
                new GetReconciliationRequestListQuery
                {
                    Roles = roles,
                    EmployeeEmail = employeeEmail
                };

            var requestList = await _mediator.Send(request);

            return Ok(requestList);
        }

        [HttpGet("{pageNumber:int}/{pageSize:int}")]
        public async Task<ActionResult<PagedResultDto<ReconciliationRequestDto>>> GetWithPaging(int pageNumber, int pageSize)
        {
            var roles = User.Claims.Where(c => c.Type == ClaimTypes.Role).ToList();
            var employeeEmail = User.FindFirst(ClaimTypes.Upn)?.Value ?? string.Empty;

            var requestList = await _mediator.Send(
                new GetReconciliationRequestPagedQuery
                {
                    Roles = roles,
                    EmployeeEmail = employeeEmail,
                    PageNumber = pageNumber,
                    PageSize = pageSize
                });

            return Ok(requestList);
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<ReconciliationRequestDto>> Get(int id)
        {
            var roles = User.Claims.Where(c => c.Type == ClaimTypes.Role).ToList();
            var employeeEmail = User.FindFirst(ClaimTypes.Upn)?.Value ?? string.Empty;

            var result = await _mediator.Send(
                new GetReconciliationRequestQuery
                {
                    Roles = roles,
                    EmployeeEmail = employeeEmail,
                    Id = id
                });

            if (result == null)
                return NoContent();

            return Ok(result);
        }

        [Authorize(Policy ="AdminOnly")]
        [HttpGet("AdminSummary")]
        public async Task<ActionResult<ReconciliationAdminSummaryDto>> Get([FromQuery] GetReconciliationAdminSummaryRequestQuery adminSummaryRequest)
        {
            var result = await _mediator.Send(adminSummaryRequest);

            if (result == null)
                return NoContent();

            return Ok(result);
        }

        [HttpPost]
        [Consumes("multipart/form-data")]
        public async Task<ActionResult> Post([FromForm] List<DocumentDto> documents)
        {
            var employeeEmail = User.FindFirst(ClaimTypes.Upn)?.Value ?? string.Empty;

            var response = await _mediator.Send(new CreateReconciliationRequestCommand { Documents = documents, EmployeeEmail = employeeEmail });
            return CreatedAtAction(nameof(Get), new { id = response });
        }

        [HttpDelete("{id}")]
        public async Task<ActionResult> Delete(int id)
        {
            await _mediator.Send(new DeleteReconciliationRequestCommand(id));
            return NoContent();
        }
    }
}
