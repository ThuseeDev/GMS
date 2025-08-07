using FluentValidation;

namespace GMS.Reconciliation.Application.Features.ReconciliationRequest.Queries.GetReconciliationRequestPagedList;
public class GetReconciliationRequestPagedQueryValidator : AbstractValidator<GetReconciliationRequestPagedQuery>
{
    public GetReconciliationRequestPagedQueryValidator()
    {
        RuleFor(r => r.PageSize)
            .NotNull().WithMessage("{PropertyName} is required.")
            .NotEmpty().WithMessage("{PropertyName} is required.")
            .GreaterThanOrEqualTo(1).WithMessage("{PropertyName} must be equal to or greater than 1");

        RuleFor(r => r.PageNumber)
            .NotNull().WithMessage("{PropertyName} is required.")
            .NotEmpty().WithMessage("{PropertyName} is required.")
            .GreaterThanOrEqualTo(1).WithMessage("{PropertyName} must be equal to or greater than 1");
    }
}
