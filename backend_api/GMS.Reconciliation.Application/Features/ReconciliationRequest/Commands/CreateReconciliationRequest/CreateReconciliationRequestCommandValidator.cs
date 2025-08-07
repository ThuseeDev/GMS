using FluentValidation;

namespace GMS.Reconciliation.Application.Features.ReconciliationRequest.Commands.CreateReconciliationRequest;
public class CreateReconciliationRequestCommandValidator : AbstractValidator<CreateReconciliationRequestCommand>
{
    public CreateReconciliationRequestCommandValidator()
    {
        RuleFor(r => r.Documents)
            .NotEmpty().WithMessage("{PropertyName} cannot be empty.");

        RuleForEach(r => r.Documents)
            .SetValidator(new DocumentValidator());
    }
}