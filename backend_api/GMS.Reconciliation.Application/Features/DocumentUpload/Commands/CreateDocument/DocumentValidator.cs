using FluentValidation;

namespace GMS.Reconciliation.Application.Features.DocumentUpload.Commands.CreateDocument;
public class DocumentValidator : AbstractValidator<CreateDocumentCommand>
{
    public DocumentValidator()
    {
        RuleFor(r => r.File)
            .NotEmpty().WithMessage("{PropertyName} is required.")
            .Must(file => file.Length > 0)
            .WithMessage("{PropertyName} cannot be empty.");

        RuleFor(r => r.File.Length)
            .LessThanOrEqualTo(5 * 1024 * 1024)
            .WithMessage("{PropertyName} size must be less than 5MB.");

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
            .Must((model, dateTo) => dateTo > model.DateFrom)
            .WithMessage("{PropertyName} must be greater than DateFrom.");

        RuleFor(r => r.UploadFor)
            .NotEmpty().WithMessage("{PropertyName} is required.");
    }

    private bool IsValidFileName(string filename, string[] validFileTypes)
    {
        var fileExtension = Path.GetExtension(filename).ToLower();

        return validFileTypes.Contains(fileExtension);
    }
}
