using GMS.Reconciliation.Application.Features.Document.Queries.GetDocument;
using GMS.Reconciliation.Application.Features.DocumentUpload.Commands.CreateDocument;
using GMS.Reconciliation.Application.Features.DocumentUpload.Commands.DeleteDocument;
using GMS.Reconciliation.Application.Features.ReconciliationRequest.Commands.CreateReconciliationRequest;
using MediatR;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace GMS.Reconciliation.Api.Controllers
{
    [Authorize(Policy = "AdminOrUser")]
    [Route("api/[controller]")]
    [ApiController]
    public class DocumentUploadController : ControllerBase
    {
        private readonly IMediator _mediator;

        public DocumentUploadController(IMediator mediator)
        {
            this._mediator = mediator;
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<DocumentDto>> Get(int id)
        {
            var result = await _mediator.Send(new GetDocumentQuery(id));

            if (result == null)
                return NotFound();

            return Ok(result);
        }

        [HttpPost]
        public async Task<ActionResult> Post(CreateDocumentCommand command)
        {
            var response = await _mediator.Send(command);
            return CreatedAtAction(nameof(Get), new { id = response }, response);
        }

        [HttpDelete("{id}")]
        public async Task<ActionResult> Delete(int id)
        {
            await _mediator.Send(new DeleteDocumentCommand(id));
            return NoContent();
        }
    }
}
