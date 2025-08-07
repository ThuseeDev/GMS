using GMS.Reconciliation.Application.Contracts.Persistence;
using GMS.Reconciliation.Domain;
using GMS.Reconciliation.Domain.ViewModels;
using GMS.Reconciliation.Persistence.DatabaseContext;
using Microsoft.EntityFrameworkCore;

namespace GMS.Reconciliation.Persistence.Repositories;
public class ReadRepository : IReadRepository
{
    private readonly ReconciliationDatabaseContext _databaseContext;

    public ReadRepository(ReconciliationDatabaseContext databaseContext)
    {
        this._databaseContext = databaseContext;
    }

    public async Task<ReconciliationAdminSummary> GetReconciliationRequestAdminSummary(
        int? requestId,
        string employeeEmail,
        int? requestStatusId,
        int? reportComplianceStatusId,
        DateTime? dateFrom,
        DateTime? dateTo,
        int pageSize,
        int pageNumber)
    {
        var baseQuery = this._databaseContext.ReconciliationRequests
            .Include(r => r.ComparisonResult);

        var summaryData = await baseQuery
            .GroupBy(x => 1)
            .Select(g => new
            {
                TotalRecords = g.Count(),
                InProgressRecords = g.Count(x => x.StatusId == 1),
                CompletedRecords = g.Count(x => x.StatusId == 2),
                FailedRecords = g.Count(x => x.StatusId == 3),
                ComplianceRecords = g.Count(x => x.ReportComplianceStatusId == 0),
                NonComplainceRecords = g.Count(x => x.ReportComplianceStatusId == 1),
                GMSExclusiveRecords = g.Count(x => x.ReportComplianceStatusId == 2),
            })
            .AsNoTracking()
            .FirstOrDefaultAsync() ?? new
            {
                TotalRecords = 0,
                InProgressRecords = 0,
                CompletedRecords = 0,
                FailedRecords = 0,
                ComplianceRecords = 0,
                NonComplainceRecords = 0,
                GMSExclusiveRecords = 0,
            };

        var pagedQuery = await baseQuery
            .Where(r =>
                 (!requestId.HasValue || r.Id == requestId) &&
                 (string.IsNullOrEmpty(employeeEmail) || r.EmployeeEmail.Equals(employeeEmail)) &&
                 (!requestStatusId.HasValue || r.StatusId.Equals(requestStatusId)) &&
                 (!reportComplianceStatusId.HasValue || r.ReportComplianceStatusId.Equals(reportComplianceStatusId)) &&
                 (dateFrom == null || dateFrom == default(DateTime) || r.DateFrom >= dateFrom) &&
                 (dateTo == null || dateTo == default(DateTime) || r.DateTo <= dateTo))
            .OrderByDescending(r => r.Id)
            .Skip((pageNumber - 1) * pageSize)
            .Take(pageSize)
            .Select(request => new ReconciliationAdminSummaryItem   
            {
                Id = request.Id,
                EmployeeEmail = request.EmployeeEmail,
                DateFrom = request.DateFrom,
                DateTo = request.DateTo,
                DateCreated = request.DateCreated,
                DateCompleted = request.DateCompleted,
                StatusId = request.StatusId,
                ComplianceStatusId = request.ReportComplianceStatusId,
                Remarks = request.Remarks
            })
            .AsNoTracking()
            .ToListAsync();

        return new ReconciliationAdminSummary
        {
            TotalRecords = summaryData.TotalRecords,
            CompletedRecords = summaryData.CompletedRecords,
            InProgressRecords = summaryData.InProgressRecords,
            FailedRecords = summaryData.FailedRecords,
            ComplianceRecords = summaryData.ComplianceRecords,
            NonComplianceRecords = summaryData.NonComplainceRecords,
            GMSExclusiveRecords = summaryData.GMSExclusiveRecords,

            PagedData = new PagedResult<ReconciliationAdminSummaryItem>()
            {
                Data = pagedQuery,
                PageNumber = pageNumber,
                PageSize = pageSize,    
                TotalRecords = summaryData.TotalRecords
            }
        };
    }
}
