using FluentValidation;
using GMS.Reconciliation.Application.Features.ReconciliationRequest.Queries.GetReconciliationRequestAdminSummary;

namespace GMS.Reconciliation.Application.Features.ReconciliationRequest.Queries.GetReconciliationAdminSummaryRequest;
public class GetReconciliationAdminSummaryRequestQueryValidator : AbstractValidator<GetReconciliationAdminSummaryRequestQuery>
{
    public GetReconciliationAdminSummaryRequestQueryValidator()
    {
        RuleFor(r => r.DateTo)
            .GreaterThan(r => r.DateFrom)
            .When(r => r.DateFrom.HasValue && r.DateTo.HasValue)
            .WithMessage("{PropertyName} must be greater than DateFrom.");

        RuleFor(r => r.PageNumber)
            .NotNull()
            .NotEmpty().WithMessage("{PropertyName} is required.")
            .GreaterThanOrEqualTo(1).WithMessage("{PropertyName} must be equal or greater than 1.");

        RuleFor(r => r.PageSize)
            .NotNull()
            .NotEmpty().WithMessage("{PropertyName} is required.")
            .GreaterThanOrEqualTo(1).WithMessage("{PropertyName} must be equal or greater than 1.");
    }
}
