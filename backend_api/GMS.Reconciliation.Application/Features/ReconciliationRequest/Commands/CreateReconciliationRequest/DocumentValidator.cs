using FluentValidation;

namespace GMS.Reconciliation.Application.Features.ReconciliationRequest.Commands.CreateReconciliationRequest;
public class DocumentValidator : AbstractValidator<DocumentDto>
{
    public DocumentValidator()
    {
        RuleFor(r => r.File)
            .NotEmpty().WithMessage("{PropertyName} is required.")
            .Must(file => file.Length > 0)
            .WithMessage("{PropertyName} cannot be empty.");

        RuleFor(r => r.File.Length)
            .LessThanOrEqualTo(15 * 1024 * 1024)
            .WithMessage("{PropertyName} size must be less than 15MB.");

        RuleFor(r => r.File.FileName)
            .Must(filename => IsValidFileName(filename, [".xlsx", ".pdf"]))
            .WithMessage("Only .xlsx and .pdf files are allowed.");

        RuleFor(r => r.DocumentType)
            .NotEmpty().WithMessage("{PropertyName} is required.")
            .NotNull();

        RuleFor(r => r.DateFrom)
            .NotEmpty().WithMessage("{PropertyName} is required.")
            .NotNull()
            .Must(date => date != default).WithMessage("{PropertyName} is invalid.");

        RuleFor(r => r.DateTo)
            .NotEmpty().WithMessage("{PropertyName} is required.")
            .NotNull()
            .Must(date => date != default)
            .WithMessage("{PropertyName} is invalid.")
            .Must((model, dateTo) => dateTo >= model.DateFrom)
            .WithMessage("{PropertyName} must be greater than or equal to DateFrom.");

        RuleFor(r => r.UploadFor)
            .NotEmpty().WithMessage("{PropertyName} is required.");
    }

    private bool IsValidFileName(string filename, string[] validFileTypes)
    {
        var fileExtension = Path.GetExtension(filename).ToLower();
        
        return validFileTypes.Contains(fileExtension);
    }
}