using GMS.Reconciliation.Domain;
using GMS.Reconciliation.Persistence.Converters;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace GMS.Reconciliation.Persistence.Configurations;
public class ReconciliationRequestConfiguration : IEntityTypeConfiguration<ReconciliationRequest>
{
    public void Configure(EntityTypeBuilder<ReconciliationRequest> builder)
    {
        builder.Property(p => p.EmployeeEmail)
            .HasConversion(new EncryptionConverter());

        builder.Property(p => p.FinalReportPath)
            .HasConversion(new EncryptionConverter());
    }
}
