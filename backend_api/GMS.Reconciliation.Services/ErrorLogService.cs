using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using GMS.Reconciliation.Application.Contracts.Services;
using GMS.Reconciliation.Domain;
using GMS.Reconciliation.Persistence.DatabaseContext;

namespace GMS.Reconciliation.Services;
public class ErrorLogService : ILogService
{
    private readonly AuditDatabaseContext _context;

    public ErrorLogService(AuditDatabaseContext context)
    {
        this._context = context;
    }
    public async Task LogAsync(ErrorLog log)
    {
        await this._context.ErrorLogs.AddAsync(log);
        await this._context.SaveChangesAsync();
    }
}
