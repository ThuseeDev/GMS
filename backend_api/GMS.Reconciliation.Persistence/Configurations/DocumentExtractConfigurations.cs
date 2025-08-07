using GMS.Reconciliation.Domain;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace GMS.Reconciliation.Persistence.Configurations;
public class DocumentExtractConfigurations : IEntityTypeConfiguration<DocumentExtract>
{
    public void Configure(EntityTypeBuilder<DocumentExtract> builder)
    {
        builder.HasOne(de => de.Document)
            .WithMany(d => d.DocumentExtracts)
            .HasForeignKey(de => de.DocumentId)
            .OnDelete(DeleteBehavior.Restrict);
    }
}
