using GMS.Reconciliation.Domain;
using GMS.Reconciliation.Persistence.Configurations;
using Microsoft.EntityFrameworkCore;

namespace GMS.Reconciliation.Persistence.DatabaseContext;
public class AuditDatabaseContext : DbContext
{
    public AuditDatabaseContext(DbContextOptions<AuditDatabaseContext> options): base(options) { }

    public DbSet<AuditLog> AuditLogs { get; set; }
    public DbSet<ErrorLog> ErrorLogs { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.ApplyConfiguration<AuditLog>(new AuditLogConfiguration());
        base.OnModelCreating(modelBuilder);
    }
}
