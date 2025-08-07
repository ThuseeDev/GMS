using GMS.Reconciliation.Domain;
using GMS.Reconciliation.Domain.Common;
using Microsoft.EntityFrameworkCore;

namespace GMS.Reconciliation.Persistence.DatabaseContext;
public class ReconciliationDatabaseContext : DbContext
{
    public ReconciliationDatabaseContext(DbContextOptions<ReconciliationDatabaseContext> options) : base(options) { }

    public DbSet<ReconciliationRequest> ReconciliationRequests { get; set; }
    public DbSet<Document> Documents { get; set; }
    public DbSet<DocumentExtract> DocumentExtracts { get; set; }
    public DbSet<ComparisonResult> ComparisonResults { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.ApplyConfigurationsFromAssembly(typeof(ReconciliationDatabaseContext).Assembly);
        base.OnModelCreating(modelBuilder);
    }

    public override Task<int> SaveChangesAsync(bool acceptAllChangesOnSuccess, CancellationToken cancellationToken = default)
    {
        foreach (var entry in base.ChangeTracker.Entries<BaseEntity>()
            .Where(e => e.State == EntityState.Modified || e.State == EntityState.Added))
        {

            entry.Entity.DateModified = DateTime.Now;

            if (entry.State == EntityState.Added)
            {
                entry.Entity.DateCreated = DateTime.Now;
            }
        }

        return base.SaveChangesAsync(acceptAllChangesOnSuccess, cancellationToken);
    }
}
