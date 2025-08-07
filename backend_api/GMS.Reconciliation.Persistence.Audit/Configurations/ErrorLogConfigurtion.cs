using GMS.Reconciliation.Domain;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace GMS.Reconciliation.Persistence.Audit.Configurations;
public class ErrorLogConfigurtion : IEntityTypeConfiguration<ErrorLog>
{
    public void Configure(EntityTypeBuilder<ErrorLog> builder)
    {
        builder.HasKey(p => p.Id);

        builder.Property(p => p.EntityName)
            .IsRequired()
            .HasMaxLength(1000);

        builder.Property(p => p.ActionName)
            .IsRequired()
            .HasMaxLength(50);
    }
}
