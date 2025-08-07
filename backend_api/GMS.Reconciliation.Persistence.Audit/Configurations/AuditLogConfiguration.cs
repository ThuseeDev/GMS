using GMS.Reconciliation.Domain;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace GMS.Reconciliation.Persistence.Configurations;
public class AuditLogConfiguration : IEntityTypeConfiguration<AuditLog>
{
    public void Configure(EntityTypeBuilder<AuditLog> builder)
    {
        builder.HasKey(p => p.Id);

        builder.Property(p => p.EntityName)
            .IsRequired()
            .HasMaxLength(1000);

        builder.Property(p => p.ActionName)
            .IsRequired()
            .HasMaxLength(50);

        builder.Property(p => p.UserId)
            .HasMaxLength(200);    
    }
}
