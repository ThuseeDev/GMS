using GMS.Reconciliation.Domain;
using GMS.Reconciliation.Persistence.Converters;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace GMS.Reconciliation.Persistence.Configurations;
public class DocumentConfiguration : IEntityTypeConfiguration<Document>
{
    public void Configure(EntityTypeBuilder<Document> builder)
    {
        builder.HasOne(d => d.ReconciliationRequest)
            .WithMany(rr => rr.Documents)
            .HasForeignKey(d => d.ReconciliationRequestId)
            .OnDelete(DeleteBehavior.Restrict);

        builder.Property(p => p.Path)
            .HasConversion(new EncryptionConverter());
    }
}
